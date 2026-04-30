import { useState } from 'react';
import { CheckCircle, ChevronLeft, Clock, RotateCcw, Trophy } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { mcqTests } from '../../data/mockData';

type TestResult = {
  testName: string;
  score: number;
  total: number;
  date: string;
  answers: number[];
};

export function StudentTestsPage() {
  const [activeTest, setActiveTest] = useState<typeof mcqTests[0] | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [message, setMessage] = useState('');

  const startTest = (test: typeof mcqTests[0]) => {
    setActiveTest(test);
    setSelectedAnswers({});
    setSubmitted(false);
    setMessage('');
  };

  const selectOption = (questionId: string, optionIndex: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const submitTest = () => {
    if (!activeTest) return;
    const answered = Object.keys(selectedAnswers).length;
    if (answered < activeTest.questions.length) {
      setMessage(`Please answer all ${activeTest.questions.length} questions before submitting.`);
      return;
    }
    let score = 0;
    activeTest.questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) score++;
    });
    setSubmitted(true);
    setResults((prev) => [
      ...prev,
      {
        testName: activeTest.testName,
        score,
        total: activeTest.questions.length,
        date: new Date().toLocaleDateString(),
        answers: activeTest.questions.map((q) => selectedAnswers[q.id]),
      },
    ]);
    setMessage(`Test submitted! You scored ${score} / ${activeTest.questions.length}.`);
  };

  const retakeTest = () => {
    if (!activeTest) return;
    setSelectedAnswers({});
    setSubmitted(false);
    setMessage('');
  };

  const exitTest = () => {
    setActiveTest(null);
    setSelectedAnswers({});
    setSubmitted(false);
    setMessage('');
  };

  if (activeTest) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-lg border border-grayBorder bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            onClick={exitTest}
          >
            <ChevronLeft className="mr-1 inline h-4 w-4" />
            Back to tests
          </button>
        </div>

        <PageHeader
          eyebrow="Active Test"
          title={activeTest.testName}
          description={`${activeTest.course} • ${activeTest.subject} • ${activeTest.questions.length} questions • ${activeTest.duration} min`}
        />

        <ActionFeedback message={message} tone={submitted ? 'success' : 'info'} />

        <div className="grid gap-6 xl:grid-cols-[1fr_280px]">
          <div className="space-y-4">
            {activeTest.questions.map((q, idx) => {
              const selected = selectedAnswers[q.id];
              return (
                <SurfaceSection key={q.id} title={`Question ${idx + 1}`}>
                  <p className="text-sm font-medium text-slate-900">{q.text}</p>
                  <div className="mt-4 grid gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = selected === optIdx;
                      const isCorrectOption = submitted && optIdx === q.correct;
                      const isWrongSelected = submitted && isSelected && optIdx !== q.correct;
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${
                            isCorrectOption
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                              : isWrongSelected
                                ? 'border-rose-300 bg-rose-50 text-rose-800'
                                : isSelected
                                  ? 'border-primary bg-primary/5 text-primary-dark'
                                  : 'border-grayBorder bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          onClick={() => selectOption(q.id, optIdx)}
                          disabled={submitted}
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border text-xs font-bold ${
                              isCorrectOption
                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                : isWrongSelected
                                  ? 'border-rose-500 bg-rose-500 text-white'
                                  : isSelected
                                    ? 'border-primary bg-primary text-white'
                                    : 'border-slate-300 text-slate-500'
                            }`}
                          >
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                      <span className="font-semibold text-slate-900">Explanation:</span> {q.explanation}
                    </div>
                  )}
                </SurfaceSection>
              );
            })}
          </div>

          <div className="space-y-4">
            <SurfaceSection title="Test progress">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Answered</span>
                  <span className="font-semibold text-slate-900">
                    {Object.keys(selectedAnswers).length} / {activeTest.questions.length}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100">
                  <div
                    className="h-2.5 rounded-full bg-primary transition-all"
                    style={{
                      width: `${(Object.keys(selectedAnswers).length / activeTest.questions.length) * 100}%`,
                    }}
                  />
                </div>
                {!submitted ? (
                  <button type="button" className="btn-primary w-full" onClick={submitTest}>
                    <CheckCircle className="mr-2 inline h-4 w-4" />
                    Submit Test
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button type="button" className="btn-outline w-full" onClick={retakeTest}>
                      <RotateCcw className="mr-2 inline h-4 w-4" />
                      Retake Test
                    </button>
                    <button type="button" className="btn-primary w-full" onClick={exitTest}>
                      Exit to Test List
                    </button>
                  </div>
                )}
              </div>
            </SurfaceSection>

            {submitted && (
              <SurfaceSection title="Result">
                <div className="text-center">
                  <Trophy className="mx-auto h-10 w-10 text-amber-500" />
                  <p className="mt-3 text-3xl font-bold text-slate-900">
                    {results[results.length - 1]?.score} / {activeTest.questions.length}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {((results[results.length - 1]?.score ?? 0) / activeTest.questions.length) * 100}% accuracy
                  </p>
                </div>
              </SurfaceSection>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Assessments"
        title="Test"
        description="Select a course and test to start your assessment. Each test contains multiple-choice questions with instant feedback."
      />

      <ActionFeedback message={message} tone="info" />

      {results.length > 0 && (
        <SurfaceSection title="Recent attempts">
          <div className="space-y-3">
            {results.map((r, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-semibold text-slate-900">{r.testName}</p>
                  <p className="text-xs text-slate-500">{r.date}</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary-dark">
                  {r.score} / {r.total}
                </span>
              </div>
            ))}
          </div>
        </SurfaceSection>
      )}

      <div className="grid gap-6">
        {Array.from(new Set(mcqTests.map((t) => t.course))).map((course) => {
          const courseTests = mcqTests.filter((t) => t.course === course);
          return (
            <SurfaceSection key={course} title={course}>
              <div className="grid gap-4 lg:grid-cols-2">
                {courseTests.map((test) => (
                  <div key={test.testName} className="rounded-lg border border-grayBorder p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold text-slate-900">{test.testName}</p>
                        <p className="mt-1 text-sm text-slate-500">
                          {test.subject} • {test.questions.length} MCQs • {test.duration} min
                        </p>
                      </div>
                      <Clock className="h-5 w-5 text-slate-400" />
                    </div>
                    <button
                      type="button"
                      className="btn-primary mt-4 w-full"
                      onClick={() => startTest(test)}
                    >
                      Start Test
                    </button>
                  </div>
                ))}
              </div>
            </SurfaceSection>
          );
        })}
      </div>
    </div>
  );
}
