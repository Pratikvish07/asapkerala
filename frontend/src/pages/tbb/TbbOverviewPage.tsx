import { Download, Plus } from 'lucide-react';
import { PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import {
  portalStats,
  tbbAnnouncements,
  learnerActivityData,
  enrollmentCategoryData,
  learnerProgressOverview,
  topCoursesByEnrollment,
} from '../../data/mockData';
import {
  DualLineActivityChart,
  DonutBreakdownChart,
  LeaderboardBarChart,
} from '../../components/Charts';

export function TbbOverviewPage() {
  const enrollmentDonutData = enrollmentCategoryData.map(({ name, value, color }) => ({
    name,
    value,
    color,
  }));

  const progressDonutData = learnerProgressOverview.map(({ name, value, color }) => ({
    name,
    value,
    color,
  }));

  const topCoursesBarData = topCoursesByEnrollment.map((c, i) => ({
    name: c.course
      .split(' ')
      .slice(0, 2)
      .join(' '),
    points: parseInt(c.enrollments.replace(/,/g, ''), 10),
    rank: i + 1,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Talent Base Builder"
        title="Welcome to Talent Base Builder Admin"
        description="Use the updated sidebar to manage users, learning, assessments, batches, results, employment, entertainment modules, the skill wallet, and inter office communication."
        actions={
          <>
            <button type="button" className="btn-primary inline-flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Create admin item
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-grayBorder px-4 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download className="h-4 w-4" />
              Export snapshot
            </button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {portalStats.tbb.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SurfaceSection title="Learner Activity">
          <DualLineActivityChart data={learnerActivityData} />
        </SurfaceSection>

        <SurfaceSection title="Quick Announcements">
          <div className="space-y-3">
            {tbbAnnouncements.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3 text-sm text-slate-600"
              >
                {item}
              </div>
            ))}
          </div>
        </SurfaceSection>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <SurfaceSection title="Enrollment by Category">
          <DonutBreakdownChart
            data={enrollmentDonutData}
            centerValue="18.4K"
            centerLabel="Total Enrollments"
          />
        </SurfaceSection>

        <SurfaceSection title="Learner Progress Overview">
          <DonutBreakdownChart
            data={progressDonutData}
            centerValue="12.5K"
            centerLabel="Total Learners"
          />
        </SurfaceSection>

        <SurfaceSection title="Top Courses by Enrollment">
          <LeaderboardBarChart data={topCoursesBarData} />
        </SurfaceSection>
      </div>
    </div>
  );
}

