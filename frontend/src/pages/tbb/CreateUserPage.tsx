import { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui';

export type UserStatus = 'Active' | 'Pending' | 'Inactive';

export type UserRecord = {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: UserStatus;
};

type UserForm = Omit<UserRecord, 'id'>;

const initialUsers: UserRecord[] = [
  { id: 'USR-1001', name: 'Asha Menon', email: 'asha.menon@asapkerala.gov.in', role: 'Admin', department: 'Operations', status: 'Active' },
  { id: 'USR-1002', name: 'Fathima N', email: 'fathima.n@asapkerala.gov.in', role: 'Coordinator', department: 'Community', status: 'Active' },
  { id: 'USR-1003', name: 'Rahul Das', email: 'rahul.das@asapkerala.gov.in', role: 'Mentor', department: 'IT-ITeS', status: 'Pending' },
  { id: 'USR-1004', name: 'Anandu P', email: 'anandu.p@asapkerala.gov.in', role: 'Trainer', department: 'Learning', status: 'Inactive' },
  { id: 'USR-1005', name: 'Sneha R', email: 'sneha.r@asapkerala.gov.in', role: 'Coordinator', department: 'HR Ops', status: 'Active' },
];

function generateId() {
  return `USR-${Math.floor(1000 + Math.random() * 9000)}`;
}

const emptyForm: UserForm = {
  name: '',
  email: '',
  role: 'Admin',
  department: '',
  status: 'Active',
};

export function CreateUserPage() {
  const [users, setUsers] = useState<UserRecord[]>(initialUsers);
  const [form, setForm] = useState<UserForm>({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const activeCount = users.filter((u) => u.status === 'Active').length;
  const pendingCount = users.filter((u) => u.status === 'Pending').length;
  const newThisWeek = 32;

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase())
  );

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.department.trim()) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (editingId) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingId ? { ...u, ...form } : u
        )
      );
      setMessage('User updated successfully.');
      setEditingId(null);
    } else {
      const newUser: UserRecord = {
        id: generateId(),
        ...form,
      };
      setUsers((prev) => [newUser, ...prev]);
      setMessage('User created successfully.');
    }
    setForm({ ...emptyForm });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEdit = (user: UserRecord) => {
    setForm({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department,
      status: user.status,
    });
    setEditingId(user.id);
    setMessage('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm({ ...emptyForm });
      }
    }
  };

  const toggleStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== id) return u;
        const next = u.status === 'Active' ? 'Inactive' : 'Active';
        return { ...u, status: next };
      })
    );
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="User Management"
        title="Create User"
        description="Provision new admin, trainer, mentor, and operations users for the Talent Base Builder workspace."
        actions={
          <button
            type="button"
            className="btn-primary inline-flex items-center gap-2"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <Plus className="h-4 w-4" />
            New user
          </button>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Active users" value={String(activeCount)} />
        <StatCard label="New users this week" value={String(newThisWeek)} />
        <StatCard label="Pending approvals" value={String(pendingCount)} tone="accent" />
      </div>

      {/* Form */}
      <section className="card-premium p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
            {editingId ? <Edit3 className="h-5 w-5 text-primary-600" /> : <Users className="h-5 w-5 text-primary-600" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit User' : 'Create New User'}
            </h3>
            <p className="text-xs text-slate-500">
              {editingId ? `Editing ${editingId}` : 'Fill the form and click Submit to add a new user.'}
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
            {message.includes('success') ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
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
              placeholder="Enter user name"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Email *</label>
            <input
              className="input-field"
              type="email"
              value={form.email}
              onChange={(e) => updateField('email', e.target.value)}
              placeholder="name@asapkerala.gov.in"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Role</label>
            <select
              className="input-field"
              value={form.role}
              onChange={(e) => updateField('role', e.target.value)}
            >
              <option>Admin</option>
              <option>Trainer</option>
              <option>Mentor</option>
              <option>Coordinator</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Department *</label>
            <input
              className="input-field"
              value={form.department}
              onChange={(e) => updateField('department', e.target.value)}
              placeholder="Operations / Learning / Assessment"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Status</label>
            <div className="flex gap-3">
              {(['Active', 'Pending', 'Inactive'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => updateField('status', s)}
                  className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
                    form.status === s
                      ? s === 'Active'
                        ? 'border-primary-500 bg-primary-50 text-primary-700'
                        : s === 'Pending'
                          ? 'border-accent bg-accent-50 text-accent-700'
                          : 'border-slate-300 bg-slate-100 text-slate-600'
                      : 'border-grayBorder text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary inline-flex items-center gap-2">
              {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? 'Update user' : 'Submit'}
            </button>
            {editingId ? (
              <button type="button" className="btn-outline" onClick={cancelEdit}>
                <X className="h-4 w-4" /> Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {/* User List */}
      <section className="card-premium p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">User Directory</h3>
            <p className="text-xs text-slate-500">Manage, activate, deactivate, and delete users.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users..."
            />
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-grayBorder">
          <div className="grid bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500" style={{ gridTemplateColumns: '1.2fr 1.5fr 0.9fr 1fr 0.8fr 1.4fr' }}>
            <div>Name</div>
            <div>Email</div>
            <div>Role</div>
            <div>Department</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          <div className="divide-y divide-grayBorder">
            {filteredUsers.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-500">No users found.</div>
            ) : (
              filteredUsers.map((user) => (
                <div
                  key={user.id}
                  className="grid items-center px-4 py-4 text-sm text-slate-600"
                  style={{ gridTemplateColumns: '1.2fr 1.5fr 0.9fr 1fr 0.8fr 1.4fr' }}
                >
                  <div className="pr-2 font-semibold text-slate-900">{user.name}</div>
                  <div className="pr-2 text-xs">{user.email}</div>
                  <div className="pr-2">
                    <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-600">
                      {user.role}
                    </span>
                  </div>
                  <div className="pr-2">{user.department}</div>
                  <div className="pr-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        user.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : user.status === 'Pending'
                            ? 'bg-accent-50 text-accent-600'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ShieldCheck className="h-3 w-3" />
                      {user.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(user)}
                      className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStatus(user.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        user.status === 'Active'
                          ? 'border border-orange-200 bg-orange-50 text-orange-600 hover:bg-orange-100'
                          : 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {user.status === 'Active' ? (
                        <>
                          <XCircle className="h-3 w-3" /> Deactivate
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-3 w-3" /> Activate
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(user.id)}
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
      </section>
    </div>
  );
}

