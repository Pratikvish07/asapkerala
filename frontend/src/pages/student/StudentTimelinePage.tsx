import { PageHeader, SurfaceSection } from '../../components/ui';
import { CourseProgressChart } from '../../components/Charts';
import { courseTimeline } from '../../data/mockData';

export function StudentTimelinePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Course analytics"
        title="Course Timeline Preview"
        description="Visual progress graph for enrolled courses with weekly milestones and completion trends."
      />

      <SurfaceSection title="React Frontend Engineering Progress">
        <CourseProgressChart data={courseTimeline} />
      </SurfaceSection>

      <SurfaceSection title="Key Milestones Achieved">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-primary/10 p-3">
              <svg className="h-6 w-6 text-primary-dark" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">Week 1-4 Complete</p>
            <p className="text-xs text-slate-500">Foundations + Core</p>
          </div>
          <div className="text-center">
            <div className="mx-auto h-12 w-12 rounded-full bg-accent/10 p-3">
              <svg className="h-6 w-6 text-accent" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">74% Overall</p>
            <p className="text-xs text-slate-500">Current Status</p>
          </div>
        </div>
      </SurfaceSection>
    </div>
  );
}

