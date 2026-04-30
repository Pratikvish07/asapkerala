import { BookOpen, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader, SurfaceSection } from '../../components/ui';
import { liveClassLinks, lmsAssignments, lmsMaterials } from '../../data/mockData';

export function StudentLmsSectionPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning hub"
        title="LMS Section"
        description="Access study materials, assignments, and live class actions from one organized learner workspace."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <SurfaceSection title="Study materials">
          <div className="space-y-3">
            {lmsMaterials.map((item) => (
              <div key={item.title} className="flex items-center justify-between rounded-lg border border-grayBorder px-4 py-4">
                <div className="flex items-start gap-3">
                  <BookOpen className="mt-0.5 h-4 w-4 text-primary-dark" />
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="text-sm text-slate-500">{item.type} - {item.updated}</p>
                  </div>
                </div>
                <button type="button" className="btn-outline" onClick={() => navigate('/student/demo-videos')}>
                  Open
                </button>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Assignments">
          <div className="space-y-3">
            {lmsAssignments.map((assignment) => (
              <div key={assignment.title} className="rounded-lg border border-grayBorder px-4 py-4">
                <p className="font-semibold text-slate-900">{assignment.title}</p>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Due {assignment.due}</span>
                  <span className="rounded-full bg-orange-50 px-3 py-1 font-semibold text-orange-700">{assignment.status}</span>
                </div>
              </div>
            ))}
          </div>
        </SurfaceSection>
      </div>

      <SurfaceSection title="Live class join">
        <div className="grid gap-4 lg:grid-cols-2">
          {liveClassLinks.map((item) => (
            <div key={item.title} className="rounded-lg border border-grayBorder bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-2 text-sm text-slate-500">{item.slot}</p>
              <button
                type="button"
                className="btn-primary mt-4 inline-flex items-center gap-2"
                onClick={() => navigate('/student/live-classes')}
              >
                <PlayCircle className="h-4 w-4" />
                {item.linkLabel}
              </button>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
