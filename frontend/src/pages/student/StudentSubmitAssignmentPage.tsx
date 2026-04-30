import { useState } from 'react';
import { FileText, UploadCloud } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { assignmentDoubts, assignmentList } from '../../data/mockData';

export function StudentSubmitAssignmentPage() {
  const [message, setMessage] = useState('');
  const [submittedIds, setSubmittedIds] = useState<Set<string>>(new Set());

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Assignments"
        title="Submit assignment"
        description="Upload files and submit assignments. Status will update after submission."
      />

      <ActionFeedback message={message} />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">

        {/* LEFT SIDE */}
        <SurfaceSection title="Assignment queue">
          <div className="space-y-4">
            {assignmentList.map((assignment) => {
              const isSubmitted = submittedIds.has(assignment.id);

              return (
                <div key={assignment.id} className="rounded-xl border border-grayBorder p-4">
                  
                  {/* HEADER */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                        <FileText className="h-3.5 w-3.5" />
                        {assignment.course}
                      </div>

                      <p className="mt-3 text-lg font-semibold text-slate-900">
                        {assignment.title}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {assignment.description}
                      </p>
                    </div>

                    <span
                      className={
                        'rounded-full px-3 py-1 text-xs font-semibold ' +
                        (isSubmitted
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-orange-50 text-orange-700')
                      }
                    >
                      {isSubmitted ? 'Submitted' : assignment.status}
                    </span>
                  </div>

                  {/* MINI INFO */}
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <Mini label="Due date" value={assignment.due} />
                    <Mini label="Max marks" value={String(assignment.maxMarks)} />
                    <Mini label="Attempts" value="1 of 3 used" />
                  </div>

                  {/* UPLOAD BOX */}
                  <div className="mt-4 rounded-xl border border-dashed border-grayBorder bg-slate-50 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                      {/* LEFT */}
                      <div className="flex items-start gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-dark shadow-sm">
                          <UploadCloud className="h-5 w-5" />
                        </div>

                        <div>
                          <p className="font-medium text-slate-900">
                            Upload PDF, DOCX, ZIP, or source files
                          </p>
                          <p className="text-sm text-slate-500">
                            {isSubmitted
                              ? 'File uploaded successfully.'
                              : 'Click submit to simulate file upload.'}
                          </p>
                        </div>
                      </div>

                      {/* BUTTON */}
                      <button
                        type="button"
                        className={
                          'btn-primary justify-center ' +
                          (isSubmitted ? 'opacity-50 cursor-not-allowed' : '')
                        }
                        onClick={() => {
                          if (!isSubmitted) {
                            setSubmittedIds((prev) => new Set(prev).add(assignment.id));
                            setMessage(
                              'Submission uploaded for ' +
                                assignment.title +
                                '. Status moved to review queue.'
                            );
                          }
                        }}
                        disabled={isSubmitted}
                      >
                        {isSubmitted ? 'Submitted' : 'Upload submission'}
                      </button>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </SurfaceSection>

        {/* RIGHT SIDE */}
        <div className="grid gap-6">

          {/* CHECKLIST */}
          <SurfaceSection title="Submission checklist">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
                Add final source file or PDF report.
              </div>
              <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
                Double-check naming format before upload.
              </div>
              <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
                Use assignment doubt support if instructions are unclear.
              </div>
              <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
                Submit before the deadline to avoid penalty.
              </div>
            </div>
          </SurfaceSection>

          {/* DOUBTS */}
          <SurfaceSection title="Recent doubts linked to assignments">
            <div className="space-y-3">
              {assignmentDoubts.map((doubt) => (
                <div key={doubt.id} className="rounded-lg border border-grayBorder px-4 py-4">
                  <p className="font-semibold text-slate-900">
                    {doubt.assignmentTitle}
                  </p>

                  <p className="mt-2 text-sm text-slate-600">
                    {doubt.question}
                  </p>

                  <p className="mt-3 text-xs font-medium text-slate-500">
                    {doubt.priority} priority | {doubt.status} | Raised on {doubt.raisedOn}
                  </p>

                  {doubt.reply ? (
                    <p className="mt-2 text-sm text-emerald-700">
                      Reply: {doubt.reply}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </SurfaceSection>

        </div>
      </div>
    </div>
  );
}

/* MINI COMPONENT */
function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-grayBorder bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        {label}
      </p>
      <p className="mt-2 text-sm text-slate-700">{value}</p>
    </div>
  );
}