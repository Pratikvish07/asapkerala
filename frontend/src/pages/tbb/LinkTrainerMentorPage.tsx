import { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  GraduationCap,
  Mail,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  X,
  XCircle,
} from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui';
import { useMentors, type Mentor } from '../../contexts/MentorContext';

type MentorForm = Omit<Mentor, 'id'>;

const emptyForm: MentorForm = {
  name: '',
  email: '',
  specialization: '',
  type: 'Mentor',
  status: 'Active',
};

export function LinkTrainerMentorPage() {
  const { mentors, addMentor, updateMentor, deleteMentor } = useMentors();
  const [form, setForm] = useState<MentorForm>({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const activeCount = mentors.filter((m) => m.status === 'Active').length;
  const trainerCount = mentors.filter((m) => m.type === 'Trainer').length;
  const mentorCount = mentors.filter((m) => m.type === 'Mentor').length;

  const filteredMentors = mentors.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.specialization.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase())
  );

  const updateField = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.specialization.trim()) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (editingId) {
      updateMentor(editingId, form);
      setMessage('Mentor/Trainer updated successfully.');
      setEditingId(null);
    } else {
      addMentor(form);
      setMessage('Mentor/Trainer added successfully. Reflects in Create Course page.');
    }
    setForm({ ...emptyForm });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEdit = (id: string) => {
    const mentor = mentors.find((m) => m.id === id);
    if (!mentor) return;
    setForm({
      name: mentor.name,
      email: mentor.email,
      specialization: mentor.specialization,
      type: mentor.type,
      status: mentor.status,
    });
    setEditingId(id);
    setMessage('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this mentor/trainer?')) {
      deleteMentor(id);
      if (editingId === id) {
        setEditingId(null);
        setForm({ ...emptyForm });
      }
    }
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
    updateMentor(id, { status: currentStatus === 'Active' ? 'Inactive' : 'Active' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning Management"
        title="Link Trainer / Mentor"
        description="Assign and manage trainers and mentors. Active mentors reflect in the Create Course page dropdown. Only system admin can add/remove mentors."
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Active mentors/trainers" value={String(activeCount)} />
        <StatCard label="Trainers" value={String(trainerCount)} />
        <StatCard label="Mentors" value={String(mentorCount)} />
      </div>

      {/* Form */}
      <section className="card-premium p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
            {editingId ? (
              <Edit3 className="h-5 w-5 text-primary-600" />
            ) : (
              <UserCog className="h-5 w-5 text-primary-600" />
            )}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit Mentor/Trainer' : 'Add Mentor / Trainer'}
            </h3>
            <p className="text-xs text-slate-500">
              {editingId
                ? `Editing ${editingId}`
                : 'New entries are immediately available in the Create Course mentor dropdown.'}
            </p>
          </div>
        </div>

        {message ? (
          <div
            className={`mt-4 flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${
              message.includes('success')
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border border-orange-200 bg-orange-50 text-orange-700'
            }`}
          >
            {message.includes('success') ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            {message}
          </div>
        ) : null}

        <form className="mt-5 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Full name *</label>
            <input
              className="input-field"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Mentor or trainer name"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Email *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input-field pl-10"
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder="name@asap.gov.in"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Specialization *</label>
            <input
              className="input-field"
              value={form.specialization}
              onChange={(e) => updateField('specialization', e.target.value)}
              placeholder="e.g. Generative AI, Medical Coding"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Type</label>
            <select
              className="input-field"
              value={form.type}
              onChange={(e) => updateField('type', e.target.value as 'Trainer' | 'Mentor')}
            >
              <option>Mentor</option>
              <option>Trainer</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-center justify-between rounded-lg border border-grayBorder px-4 py-3">
              <span className="text-sm text-slate-600">Active status (reflects in course dropdown)</span>
              <button
                type="button"
                onClick={() => updateField('status', form.status === 'Active' ? 'Inactive' : 'Active')}
                className={`relative inline-flex h-6 w-11 rounded-full transition ${
                  form.status === 'Active' ? 'bg-primary-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    form.status === 'Active' ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </label>
          </div>

          <div className="sm:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary inline-flex items-center gap-2">
              {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? 'Update' : 'Add Mentor/Trainer'}
            </button>
            {editingId ? (
              <button type="button" className="btn-outline" onClick={cancelEdit}>
                <X className="h-4 w-4" /> Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {/* Mentor List */}
      <section className="card-premium p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Mentor / Trainer Directory</h3>
            <p className="text-xs text-slate-500">
              Only <strong>Active</strong> mentors appear in the Create Course page dropdown.
            </p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search mentors..."
            />
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-grayBorder">
          <div
            className="grid bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
            style={{ gridTemplateColumns: '1fr 1.2fr 1fr 0.7fr 0.7fr 1.8fr' }}
          >
            <div>Name</div>
            <div>Email</div>
            <div>Specialization</div>
            <div>Type</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          <div className="divide-y divide-grayBorder">
            {filteredMentors.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-500">No mentors found.</div>
            ) : (
              filteredMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="grid items-center px-4 py-4 text-sm text-slate-600"
                  style={{ gridTemplateColumns: '1fr 1.2fr 1fr 0.7fr 0.7fr 1.8fr' }}
                >
                  <div className="pr-2 font-semibold text-slate-900">{mentor.name}</div>
                  <div className="pr-2 text-xs">{mentor.email}</div>
                  <div className="pr-2">{mentor.specialization}</div>
                  <div className="pr-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        mentor.type === 'Mentor'
                          ? 'bg-primary-50 text-primary-700'
                          : 'bg-gold-50 text-gold-dark'
                      }`}
                    >
                      <GraduationCap className="h-3 w-3" />
                      {mentor.type}
                    </span>
                  </div>
                  <div className="pr-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${
                        mentor.status === 'Active'
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-slate-200 bg-slate-100 text-slate-500'
                      }`}
                    >
                      {mentor.status === 'Active' && <ShieldCheck className="h-3 w-3" />}
                      {mentor.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(mentor.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(mentor.id, mentor.status)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
                        mentor.status === 'Active'
                          ? 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          : 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {mentor.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(mentor.id)}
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

        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Active — shows in Create Course dropdown
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-300" /> Inactive — hidden from dropdown
          </span>
        </div>
      </section>
    </div>
  );
}

