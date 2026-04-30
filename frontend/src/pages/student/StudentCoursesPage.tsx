import { Award, CalendarDays, PlayCircle, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader, SurfaceSection } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { studentCourseCards, studentLiveClasses } from '../../data/mockData';

export function StudentCoursesPage() {
  const navigate = useNavigate();
  const { user, getStudentEnrollments } = useAuth();
  const enrolledCourses = user ? getStudentEnrollments(user.email) : [];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning"
        title="My courses"
        description="Registered students see the courses they purchased from the website and can continue learning from the dashboard."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {enrolledCourses.length > 0
          ? enrolledCourses.map((course, index) => (
          <SurfaceSection key={course.id} title={course.courseTitle}>
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Mini label="Mentor" value={course.mentor || 'Assigned by ASAP Kerala'} />
                <Mini label="Mode" value={course.mode} />
                <Mini label="Duration" value={course.duration} />
                <Mini label="Fee" value={course.fee} />
              </div>
              <div>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Progress</span>
                  <span>{Math.min(30 + index * 18, 92)}%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-100">
                  <div className="h-3 rounded-full bg-primary" style={{ width: `${Math.min(30 + index * 18, 92)}%` }} />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                  <Award className="h-3.5 w-3.5" />
                  Purchased on: {new Date(course.purchasedAt).toLocaleDateString()}
                </div>
                <button
                  type="button"
                  className="btn-primary inline-flex items-center gap-2"
                  onClick={() => navigate('/student/live-classes')}
                >
                  <PlayCircle className="h-4 w-4" />
                  Enter course
                </button>
              </div>
            </div>
          </SurfaceSection>
            ))
          : studentCourseCards.map((course) => (
          <SurfaceSection key={course.title} title={course.title}>
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Mini label="Mentor" value={course.mentor} />
                <Mini label="Next class" value={course.nextClass} />
                <Mini label="Attendance" value={course.attendance} />
                <Mini label="Assessment" value={course.assessmentStatus} />
              </div>
              <div>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-slate-100">
                  <div className="h-3 rounded-full bg-primary" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                  <Award className="h-3.5 w-3.5" />
                  Certification: {course.certificateStatus}
                </div>
                <button
                  type="button"
                  className="btn-primary inline-flex items-center gap-2"
                  onClick={() => navigate('/student/live-classes')}
                >
                  <PlayCircle className="h-4 w-4" />
                  Live class
                </button>
              </div>
            </div>
          </SurfaceSection>
        ))}
      </div>

      <SurfaceSection title="Live classes for students">
        <div className="grid gap-4 lg:grid-cols-3">
          {studentLiveClasses.map((item) => (
            <div key={item.title} className="rounded-lg border border-grayBorder bg-slate-50 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                  <Video className="h-5 w-5" />
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.status === 'Live now' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <p className="mt-4 font-semibold text-slate-900">{item.title}</p>
              <p className="mt-2 text-sm text-slate-500">Mentor: {item.mentor}</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays className="h-4 w-4 text-primary-dark" />
                <span>{item.slot}</span>
              </div>
              <button
                type="button"
                className="btn-primary mt-4 inline-flex items-center gap-2"
                onClick={() => navigate('/student/live-classes')}
              >
                <PlayCircle className="h-4 w-4" />
                {item.actionLabel}
              </button>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-grayBorder bg-slate-50 p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm text-slate-700">{value}</p>
    </div>
  );
}
