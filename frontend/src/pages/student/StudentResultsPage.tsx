import { PageHeader, SurfaceSection } from '../../components/ui';
import { leaderboard, testResults } from '../../data/mockData';

export function StudentResultsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Scores"
        title="Result management"
        description="See completed tests along with leaderboard positioning."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <SurfaceSection title="Completed tests">
          <div className="space-y-3">
            {testResults.map((result) => (
              <div key={result.title} className="flex flex-col gap-2 rounded-lg border border-grayBorder px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{result.title}</p>
                  <p className="text-sm text-slate-500">{result.status}</p>
                </div>
                <div className="text-sm text-slate-600">
                  {result.score} | {result.rank}
                </div>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Leaderboard">
          <div className="space-y-3">
            {leaderboard.map((entry, index) => (
              <div key={entry.name} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <p className="font-semibold text-slate-900">
                  #{index + 1} {entry.name}
                </p>
                <p className="text-sm text-slate-600">{entry.points} pts</p>
              </div>
            ))}
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}
