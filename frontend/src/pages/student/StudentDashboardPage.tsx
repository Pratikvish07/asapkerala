import {
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle,
  Clock3,
  Coins,
  GraduationCap,
  Medal,
  TrendingUp,
  Upload,
  Users,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DonutBreakdownChart } from '../../components/Charts';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import {
  assessmentsOverview,
  enrollmentCategoryData,
  learnerProgressOverview,
  liveClassSummary,
  platformUsageData,
  recentAnnouncements,
  studentAttendanceSummary,
  studentDashboardModuleCards,
  topCoursesByEnrollment,
  topDevices,
} from '../../data/mockData';

const kpiIcons = {
  users: Users,
  book: BookOpen,
  cap: GraduationCap,
  bar: TrendingUp,
  clock: Clock3,
  badge: Medal,
  attendance: CheckCircle,
  coins: Coins,
} as const;

const kpiStyles = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-600',
  violet: 'bg-violet-50 text-violet-600',
  amber: 'bg-amber-50 text-amber-600',
  cyan: 'bg-cyan-50 text-cyan-600',
  rose: 'bg-rose-50 text-rose-600',
  teal: 'bg-teal-50 text-teal-600',
  orange: 'bg-orange-50 text-orange-600',
} as const;

const basePersonalKpis = [
  { label: 'My Attendance', value: '92%', change: '+2%', icon: 'attendance' as const, color: 'teal' as const },
  { label: 'Pending Assignments', value: '2', change: '-1', icon: 'clock' as const, color: 'amber' as const },
  { label: 'Next Test', value: '2 days', change: 'Upcoming', icon: 'badge' as const, color: 'rose' as const },
  { label: 'Skill Coins', value: '145', change: '+12 this week', icon: 'coins' as const, color: 'orange' as const },
  { label: 'Course Progress', value: '74%', change: '+6%', icon: 'bar' as const, color: 'blue' as const },
];

export function StudentDashboardPage() {
  const navigate = useNavigate();
  const [dashboardMessage, setDashboardMessage] = useState('');
  const { user, getStudentEnrollments } = useAuth();
  const enrolledCourses = user ? getStudentEnrollments(user.email) : [];
  const personalKpis = [
    ...basePersonalKpis,
    {
      label: 'Active Courses',
      value: String(enrolledCourses.length || 0),
      change: enrolledCourses.length > 0 ? 'Purchased and ready' : 'Buy a course to begin',
      icon: 'book' as const,
      color: 'green' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Student portal"
        title="Dashboard"
        description="Welcome back! Here is your personalized learning overview."
        actions={
          <>
            <button
              type="button"
              className="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-grayBorder bg-white px-4 py-2.5 text-sm font-medium text-slate-700 sm:w-auto"
              onClick={() => setDashboardMessage('Date range filter applied for May 2024 in this student dashboard demo.')}
            >
              01 May 2024 - 31 May 2024
              <CalendarDays className="h-4 w-4 text-slate-500" />
            </button>
            <button
              type="button"
              className="inline-flex w-full items-center justify-between gap-2 rounded-lg border border-grayBorder bg-white px-4 py-2.5 text-sm font-medium text-slate-700 sm:w-auto"
              onClick={() => setDashboardMessage('Comparison mode enabled with Apr 2024 for the current dashboard metrics.')}
            >
              Compare with: Apr 2024
            </button>
          </>
        }
      />

      <ActionFeedback message={dashboardMessage} tone="info" />

      <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        {personalKpis.map((item) => {
          const Icon = kpiIcons[item.icon];
          const iconStyle = kpiStyles[item.color as keyof typeof kpiStyles];
          return (
            <div key={item.label} className="card-premium min-w-0 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconStyle}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <Bell className="h-4 w-4 text-slate-300" />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-500">{item.label}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{item.value}</p>
              <p className="mt-2 text-sm font-medium text-emerald-600">{item.change}</p>
            </div>
          );
        })}
      </div>

      <SurfaceSection title="Quick Actions">
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'Go to LMS', icon: BookOpen, path: '/student/lms-section' },
            { label: 'Submit Assignment', icon: Upload, path: '/student/submit-assignment' },
            { label: 'Take Test', icon: Zap, path: '/student/take-test' },
            { label: 'Browse Marketplace', icon: TrendingUp, path: '/student/marketplace' },
            { label: 'Mark Attendance', icon: CheckCircle, path: '/student/attendance' },
            { label: 'Resume Builder', icon: GraduationCap, path: '/student/resume-builder' },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-grayBorder bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-primary hover:bg-slate-50"
                onClick={() => navigate(action.path)}
              >
                <Icon className="h-4 w-4 text-primary-dark" />
                {action.label}
              </button>
            );
          })}
        </div>
      </SurfaceSection>

      {enrolledCourses.length > 0 ? (
        <SurfaceSection title="Purchased Courses">
          <div className="grid gap-4 md:grid-cols-2">
            {enrolledCourses.map((course) => (
              <div key={course.id} className="rounded-xl border border-grayBorder bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{course.courseTitle}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {course.sector} | {course.mode} | {course.duration}
                </p>
                <p className="mt-2 text-sm text-primary-dark">Mentor: {course.mentor || 'Assigned by ASAP Kerala'}</p>
              </div>
            ))}
          </div>
        </SurfaceSection>
      ) : null}

      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <SurfaceSection title="Attendance Snapshot">
          <div className="space-y-4">
            {studentAttendanceSummary.slice(0, 1).map((item) => (
              <div key={item.month} className="rounded-lg border border-grayBorder bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">{item.month}</p>
                  <p className="text-sm font-bold text-slate-900">{item.percentage}%</p>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-200">
                  <div className="h-3 rounded-full bg-primary" style={{ width: `${item.percentage}%` }} />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {item.present} present / {item.total} total days
                </p>
              </div>
            ))}
            <button
              type="button"
              className="text-sm font-semibold text-primary-dark"
              onClick={() => navigate('/student/attendance')}
            >
              View full attendance →
            </button>
          </div>
        </SurfaceSection>

        <SurfaceSection title="Student Ecosystem Modules">
          <div className="grid gap-4 md:grid-cols-2">
            {studentDashboardModuleCards.map((item) => (
              <button
                key={item.title}
                type="button"
                className="rounded-xl border border-grayBorder bg-slate-50 p-4 text-left transition hover:border-primary hover:bg-white"
                onClick={() => navigate(item.path)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold text-primary-dark">{item.actionLabel}</p>
              </button>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Enrollments by Course Category">
          <DonutBreakdownChart data={enrollmentCategoryData} centerValue="18,392" centerLabel="Total" />
          <div className="mt-4 space-y-3">
            {enrollmentCategoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-medium text-slate-700">{item.share} ({item.value.toLocaleString()})</span>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Top Courses by Enrollments">
          <div className="space-y-4">
            {topCoursesByEnrollment.map((item) => (
              <div key={item.course} className="flex items-start justify-between gap-4 border-b border-grayBorder pb-3 last:border-b-0">
                <p className="text-sm font-medium text-slate-700">{item.course}</p>
                <p className="text-sm font-semibold text-slate-900">{item.enrollments}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-6 text-sm font-semibold text-primary-dark"
            onClick={() => navigate('/student/my-courses')}
          >
            View all courses
          </button>
        </SurfaceSection>
      </div>

      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <SurfaceSection title="Learner Progress Overview">
          <DonutBreakdownChart data={learnerProgressOverview} centerValue="12,458" centerLabel="Total Learners" />
          <div className="mt-4 space-y-3">
            {learnerProgressOverview.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 text-slate-600">
                  <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-medium text-slate-700">{item.share} ({item.value.toLocaleString()})</span>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Course Completion Rate">
          <div className="flex h-[260px] flex-col items-center justify-center">
            <div className="relative h-44 w-44 rounded-full bg-[conic-gradient(#3B82F6_0_62%,#E5E7EB_62%_100%)] p-5">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white">
                <p className="text-4xl font-bold text-slate-900">62%</p>
                <p className="mt-1 text-sm text-slate-500">Average Completion Rate</p>
              </div>
            </div>
            <p className="mt-4 text-sm font-medium text-emerald-600">+ 6% <span className="text-slate-500">vs Apr 2024</span></p>
          </div>
        </SurfaceSection>

        <SurfaceSection title="Live Classes Summary">
          <div className="space-y-4">
            {liveClassSummary.map((item) => (
              <div key={item.label} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <p className="text-sm text-slate-600">{item.label}</p>
                <p className="text-lg font-bold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-5 text-sm font-semibold text-primary-dark"
            onClick={() => navigate('/student/live-classes')}
          >
            View live classes
          </button>
        </SurfaceSection>

        <SurfaceSection title="Recent Announcements">
          <div className="space-y-4">
            {recentAnnouncements.map((item) => (
              <div key={item.title} className="border-b border-grayBorder pb-4 last:border-b-0">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.date}</p>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-500">{item.text}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-5 text-sm font-semibold text-primary-dark"
            onClick={() => navigate('/student/newsletter')}
          >
            View all announcements
          </button>
        </SurfaceSection>
      </div>

      <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <SurfaceSection title="Assessments Overview">
          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-1">
            {assessmentsOverview.map((item) => (
              <div key={item.label} className="rounded-lg border border-grayBorder bg-slate-50 p-4">
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-5 text-sm font-semibold text-primary-dark"
            onClick={() => navigate('/student/take-test')}
          >
            View assessments report
          </button>
        </SurfaceSection>

        <SurfaceSection title="Platform Usage Overview">
          <div className="space-y-5">
            {platformUsageData.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-semibold text-slate-900">{item.value}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100">
                  <div className="h-2.5 rounded-full" style={{ width: `${item.value}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-grayBorder pt-5">
            <p className="text-sm font-semibold text-slate-900">Top Devices</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {topDevices.map((item) => (
                <div key={item.label} className="rounded-lg bg-slate-50 px-4 py-3">
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}
