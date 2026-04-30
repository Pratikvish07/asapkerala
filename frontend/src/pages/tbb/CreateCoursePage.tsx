import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  GraduationCap,
  ImageIcon,
  PlayCircle,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Video,
  X,
  XCircle,
} from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui';
import {
  loadAdminCourses,
  saveAdminCourses,
  type AdminCourseRecord as CourseRecord,
} from '../../data/adminContentStore';
import { useMentors } from '../../contexts/MentorContext';

function generateId() {
  return `CRS-${Math.floor(2000 + Math.random() * 9000)}`;
}

const emptyForm: Omit<CourseRecord, 'id'> = {
  title: '',
  timeline: '',
  mentor: '',
  fee: '',
  sector: 'IT-ITeS',
  mode: 'Online',
  status: 'Draft',
  demoVideo: '',
  description: '',
  imageUrl: '',
};

export function CreateCoursePage() {
  const { getActiveMentorNames } = useMentors();
  const mentorNames = getActiveMentorNames();
  const [courses, setCourses] = useState<CourseRecord[]>(loadAdminCourses);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  useEffect(() => {
    saveAdminCourses(courses);
  }, [courses]);

  const publishedCount = courses.filter((c) => c.status === 'Approved').length;
  const pendingCount = courses.filter((c) => c.status === 'Pending Approval').length;
  const draftCount = courses.filter((c) => c.status === 'Draft').length;

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.mentor.toLowerCase().includes(search.toLowerCase()) ||
      c.sector.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === 'All' || c.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const updateField = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.timeline.trim() || !form.mentor.trim() || !form.fee.trim()) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (editingId) {
      setCourses((prev) => prev.map((c) => (c.id === editingId ? { ...c, ...form } : c)));
      setMessage('Course updated successfully.');
      setEditingId(null);
    } else {
      const newCourse: CourseRecord = {
        id: generateId(),
        ...form,
        status: 'Approved',
      };
      setCourses((prev) => [newCourse, ...prev]);
      setMessage('Course created successfully and published on the website.');
    }
    setForm({ ...emptyForm });
    setTimeout(() => setMessage(''), 4000);
  };

  const handleEdit = (course: CourseRecord) => {
    setForm({
      title: course.title,
      timeline: course.timeline,
      mentor: course.mentor,
      fee: course.fee,
      sector: course.sector,
      mode: course.mode,
      status: course.status,
      demoVideo: course.demoVideo,
      description: course.description,
      imageUrl: course.imageUrl,
    });
    setEditingId(course.id);
    setMessage('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this course?')) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm({ ...emptyForm });
      }
    }
  };

  const handleSubmitForApproval = (id: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Pending Approval' as const } : c))
    );
  };

  const handleApprove = (id: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Approved' as const } : c))
    );
  };

  const handleReject = (id: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Rejected' as const } : c))
    );
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setMessage('');
  };

  const statusBadge = (status: CourseRecord['status']) => {
    switch (status) {
      case 'Approved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Pending Approval':
        return 'bg-accent-50 text-accent-600 border-accent-200';
      case 'Rejected':
        return 'bg-red-50 text-red-600 border-red-200';
      default:
        return 'bg-slate-100 text-slate-500 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning Management"
        title="Create Course"
        description="Configure course timeline, mentor, fee, sector, mode, image, and demo video. New courses publish to the website immediately from TBB admin."
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total courses" value={String(courses.length)} />
        <StatCard label="Published (Approved)" value={String(publishedCount)} />
        <StatCard label="Pending Approval" value={String(pendingCount)} tone="accent" />
        <StatCard label="Drafts" value={String(draftCount)} />
      </div>

      {/* Form */}
      <section className="card-premium p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
            {editingId ? <Edit3 className="h-5 w-5 text-primary-600" /> : <BookOpen className="h-5 w-5 text-primary-600" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit Course' : 'Create New Course'}
            </h3>
            <p className="text-xs text-slate-500">
              {editingId ? `Editing ${editingId}` : 'New courses created here are published to the website immediately.'}
            </p>
          </div>
        </div>

        {message ? (
          <div
            className={`mt-4 flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${
              message.includes('success') || message.includes('Draft')
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border border-orange-200 bg-orange-50 text-orange-700'
            }`}
          >
            {message.includes('success') || message.includes('Draft') ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            {message}
          </div>
        ) : null}

        <form className="mt-5 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Course title *</label>
            <input
              className="input-field"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="e.g. Generative AI & Prompt Engineering"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Timeline *</label>
            <input
              className="input-field"
              value={form.timeline}
              onChange={(e) => updateField('timeline', e.target.value)}
              placeholder="e.g. 12 weeks / 150 hours"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Mentor *</label>
            <select
              className="input-field"
              value={form.mentor}
              onChange={(e) => updateField('mentor', e.target.value)}
              required
            >
              <option value="">Select mentor...</option>
              {mentorNames.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
            {mentorNames.length === 0 && (
              <p className="mt-1 text-xs text-orange-600">
                No active mentors found. Add mentors in "Link Trainer / Mentor" page first.
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Course fee *</label>
            <input
              className="input-field"
              value={form.fee}
              onChange={(e) => updateField('fee', e.target.value)}
              placeholder="e.g. Rs. 18,000"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Sector</label>
            <select
              className="input-field"
              value={form.sector}
              onChange={(e) => updateField('sector', e.target.value)}
            >
              <option>IT-ITeS</option>
              <option>Healthcare</option>
              <option>Media</option>
              <option>BFSI</option>
              <option>Manufacturing</option>
              <option>Hospitality</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Mode</label>
            <select
              className="input-field"
              value={form.mode}
              onChange={(e) => updateField('mode', e.target.value as CourseRecord['mode'])}
            >
              <option>Online</option>
              <option>Blended</option>
              <option>Offline</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Course image URL</label>
            <input
              className="input-field"
              value={form.imageUrl}
              onChange={(e) => updateField('imageUrl', e.target.value)}
              placeholder="https://.../course-cover.jpg"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Demo video URL</label>
            <div className="relative">
              <Video className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input-field pl-10"
                value={form.demoVideo}
                onChange={(e) => updateField('demoVideo', e.target.value)}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Description</label>
            <textarea
              className="input-field min-h-24"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Brief course description..."
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary inline-flex items-center gap-2">
              {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? 'Update course' : 'Create & Publish'}
            </button>
            {editingId ? (
              <button type="button" className="btn-outline" onClick={cancelEdit}>
                <X className="h-4 w-4" /> Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {/* Course List */}
      <section className="card-premium p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Course Directory</h3>
            <p className="text-xs text-slate-500">
              <strong>Approved</strong> courses reflect on the public website. New courses from this page are published immediately.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              className="input-field w-auto text-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option>All</option>
              <option>Draft</option>
              <option>Pending Approval</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input-field pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
              />
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-grayBorder">
          <div
            className="grid bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
            style={{ gridTemplateColumns: '1.5fr 0.8fr 0.8fr 0.8fr 0.9fr 1.6fr' }}
          >
            <div>Course</div>
            <div>Timeline</div>
            <div>Mentor</div>
            <div>Fee</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          <div className="divide-y divide-grayBorder">
            {filteredCourses.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-500">No courses found.</div>
            ) : (
              filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="grid items-center px-4 py-4 text-sm text-slate-600"
                  style={{ gridTemplateColumns: '1.5fr 0.8fr 0.8fr 0.8fr 0.9fr 1.6fr' }}
                >
                  <div className="pr-2">
                    <p className="font-semibold text-slate-900">{course.title}</p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      <GraduationCap className="inline h-3 w-3 mr-1" />
                      {course.sector} · {course.mode}
                    </p>
                  </div>
                  <div className="pr-2 text-xs">{course.timeline}</div>
                  <div className="pr-2">{course.mentor}</div>
                  <div className="pr-2 font-semibold text-primary-700">{course.fee}</div>
                  <div className="pr-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${statusBadge(course.status)}`}
                    >
                      {course.status === 'Approved' && <ShieldCheck className="h-3 w-3" />}
                      {course.status === 'Pending Approval' && <Clock className="h-3 w-3" />}
                      {course.status === 'Draft' && <ImageIcon className="h-3 w-3" />}
                      {course.status === 'Rejected' && <XCircle className="h-3 w-3" />}
                      {course.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(course)}
                      className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>

                    {course.status === 'Draft' && (
                      <button
                        type="button"
                        onClick={() => handleSubmitForApproval(course.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-primary-200 bg-primary-50 px-2.5 py-1.5 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
                      >
                        <PlayCircle className="h-3 w-3" /> Submit
                      </button>
                    )}

                    {course.status === 'Pending Approval' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleApprove(course.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                        >
                          <ShieldCheck className="h-3 w-3" /> Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleReject(course.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          <XCircle className="h-3 w-3" /> Reject
                        </button>
                      </>
                    )}

                    {course.demoVideo && (
                      <a
                        href={course.demoVideo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                      >
                        <Eye className="h-3 w-3" /> Demo
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(course.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-slate-300" /> Draft — only visible to TBB</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-accent" /> Pending Approval — waiting for system admin</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Approved — visible on public website</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-400" /> Rejected — needs revision</span>
        </div>
      </section>
    </div>
  );
}
