import { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  RotateCcw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  UserCog,
  X,
  XCircle,
} from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui';

export type ModificationRecord = {
  id: string;
  userId: string;
  name: string;
  fieldChanged: string;
  updatedRole: string;
  updatedBy: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Reverted';
  pushInstantly: boolean;
};

const initialRecords: ModificationRecord[] = [
  {
    id: 'MOD-1001',
    userId: 'USR-1044',
    name: 'Anandu P',
    fieldChanged: 'Role to Trainer',
    updatedRole: 'Trainer',
    updatedBy: 'Admin Desk',
    reason: 'Promoted after certification completion.',
    status: 'Pending',
    pushInstantly: false,
  },
  {
    id: 'MOD-1002',
    userId: 'USR-1056',
    name: 'Sneha R',
    fieldChanged: 'Department',
    updatedRole: 'Coordinator',
    updatedBy: 'HR Ops',
    reason: 'Department transfer to Learning Management.',
    status: 'Approved',
    pushInstantly: true,
  },
  {
    id: 'MOD-1003',
    userId: 'USR-1078',
    name: 'Joel Mathew',
    fieldChanged: 'Phone Number',
    updatedRole: 'Mentor',
    updatedBy: 'Admin Desk',
    reason: 'Updated mobile after SIM change request.',
    status: 'Reverted',
    pushInstantly: false,
  },
  {
    id: 'MOD-1004',
    userId: 'USR-1092',
    name: 'Meera K',
    fieldChanged: 'Role to Admin',
    updatedRole: 'Admin',
    updatedBy: 'HR Ops',
    reason: 'Seniority-based promotion to admin panel.',
    status: 'Pending',
    pushInstantly: false,
  },
];

function generateId() {
  return `MOD-${Math.floor(1000 + Math.random() * 9000)}`;
}

const emptyForm = {
  userId: '',
  name: '',
  fieldChanged: '',
  updatedRole: 'Admin',
  updatedBy: 'Admin Desk',
  reason: '',
  status: 'Pending' as ModificationRecord['status'],
  pushInstantly: false,
};

export function ModifiedUserPage() {
  const [records, setRecords] = useState<ModificationRecord[]>(initialRecords);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  const updatedToday = records.length;
  const awaitingReview = records.filter((r) => r.status === 'Pending').length;
  const escalated = records.filter((r) => r.status === 'Reverted').length;

  const filteredRecords = records.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.userId.toLowerCase().includes(search.toLowerCase()) ||
      r.fieldChanged.toLowerCase().includes(search.toLowerCase()) ||
      r.updatedBy.toLowerCase().includes(search.toLowerCase())
  );

  const updateField = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.userId.trim() || !form.name.trim() || !form.fieldChanged.trim() || !form.reason.trim()) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (editingId) {
      setRecords((prev) =>
        prev.map((r) => (r.id === editingId ? { ...r, ...form } : r))
      );
      setMessage('Modification updated successfully.');
      setEditingId(null);
    } else {
      const newRecord: ModificationRecord = {
        id: generateId(),
        ...form,
      };
      setRecords((prev) => [newRecord, ...prev]);
      setMessage('Modification submitted successfully.');
    }
    setForm({ ...emptyForm });
    setTimeout(() => setMessage(''), 3000);
  };

  const handleEdit = (record: ModificationRecord) => {
    setForm({
      userId: record.userId,
      name: record.name,
      fieldChanged: record.fieldChanged,
      updatedRole: record.updatedRole,
      updatedBy: record.updatedBy,
      reason: record.reason,
      status: record.status,
      pushInstantly: record.pushInstantly,
    });
    setEditingId(record.id);
    setMessage('');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this modification record?')) {
      setRecords((prev) => prev.filter((r) => r.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setForm({ ...emptyForm });
      }
    }
  };

  const handleRevert = (id: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Reverted' as const } : r))
    );
  };

  const handleApprove = (id: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Approved' as const } : r))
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
        title="Modified User"
        description="Review recent user edits, role changes, and account corrections before they go live across the system."
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Updated today" value={String(updatedToday)} />
        <StatCard label="Awaiting review" value={String(awaitingReview)} />
        <StatCard label="Escalated edits" value={String(escalated)} tone="accent" />
      </div>

      {/* Form */}
      <section className="card-premium p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
            {editingId ? <Edit3 className="h-5 w-5 text-primary-600" /> : <UserCog className="h-5 w-5 text-primary-600" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit Modification' : 'Submit User Modification'}
            </h3>
            <p className="text-xs text-slate-500">
              {editingId ? `Editing ${editingId}` : 'Record user changes and push after review.'}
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
            <label className="mb-2 block text-sm font-semibold text-slate-700">User ID *</label>
            <input
              className="input-field"
              value={form.userId}
              onChange={(e) => updateField('userId', e.target.value)}
              placeholder="USR-1044"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Name *</label>
            <input
              className="input-field"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="User full name"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Field changed *</label>
            <input
              className="input-field"
              value={form.fieldChanged}
              onChange={(e) => updateField('fieldChanged', e.target.value)}
              placeholder="Role to Trainer / Department / Phone Number"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Updated role</label>
            <select
              className="input-field"
              value={form.updatedRole}
              onChange={(e) => updateField('updatedRole', e.target.value)}
            >
              <option>Admin</option>
              <option>Trainer</option>
              <option>Mentor</option>
              <option>Coordinator</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Updated by</label>
            <input
              className="input-field"
              value={form.updatedBy}
              onChange={(e) => updateField('updatedBy', e.target.value)}
              placeholder="Admin Desk / HR Ops"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Status</label>
            <select
              className="input-field"
              value={form.status}
              onChange={(e) => updateField('status', e.target.value as ModificationRecord['status'])}
            >
              <option>Pending</option>
              <option>Approved</option>
              <option>Reverted</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Reason for modification *</label>
            <textarea
              className="input-field min-h-24"
              value={form.reason}
              onChange={(e) => updateField('reason', e.target.value)}
              placeholder="Describe why this record was changed"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-center justify-between rounded-lg border border-grayBorder px-4 py-3">
              <span className="text-sm text-slate-600">Push instantly without extra review</span>
              <button
                type="button"
                onClick={() => updateField('pushInstantly', !form.pushInstantly)}
                className={`relative inline-flex h-6 w-11 rounded-full transition ${
                  form.pushInstantly ? 'bg-primary-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    form.pushInstantly ? 'right-1' : 'left-1'
                  }`}
                />
              </button>
            </label>
          </div>

          <div className="sm:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary inline-flex items-center gap-2">
              {editingId ? <Save className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              {editingId ? 'Update modification' : 'Submit'}
            </button>
            {editingId ? (
              <button type="button" className="btn-outline" onClick={cancelEdit}>
                <X className="h-4 w-4" /> Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      {/* Modifications List */}
      <section className="card-premium p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Modification History</h3>
            <p className="text-xs text-slate-500">Review, approve, revert, and edit user changes.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search modifications..."
            />
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-grayBorder">
          <div
            className="grid bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
            style={{ gridTemplateColumns: '1fr 1.2fr 1fr 1fr 0.8fr 1.8fr' }}
          >
            <div>User ID</div>
            <div>Name</div>
            <div>Field changed</div>
            <div>Updated by</div>
            <div>Status</div>
            <div>Actions</div>
          </div>
          <div className="divide-y divide-grayBorder">
            {filteredRecords.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-500">No modifications found.</div>
            ) : (
              filteredRecords.map((record) => (
                <div
                  key={record.id}
                  className="grid items-center px-4 py-4 text-sm text-slate-600"
                  style={{ gridTemplateColumns: '1fr 1.2fr 1fr 1fr 0.8fr 1.8fr' }}
                >
                  <div className="pr-2 font-mono text-xs text-slate-500">{record.userId}</div>
                  <div className="pr-2 font-semibold text-slate-900">{record.name}</div>
                  <div className="pr-2">{record.fieldChanged}</div>
                  <div className="pr-2">{record.updatedBy}</div>
                  <div className="pr-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                        record.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700'
                          : record.status === 'Pending'
                            ? 'bg-accent-50 text-accent-600'
                            : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      <ShieldCheck className="h-3 w-3" />
                      {record.status}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(record)}
                      className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                    >
                      <Edit3 className="h-3 w-3" /> Edit
                    </button>
                    {record.status !== 'Approved' && (
                      <button
                        type="button"
                        onClick={() => handleApprove(record.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                      >
                        <CheckCircle2 className="h-3 w-3" /> Approve
                      </button>
                    )}
                    {record.status !== 'Reverted' && (
                      <button
                        type="button"
                        onClick={() => handleRevert(record.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-semibold text-orange-600 transition hover:bg-orange-100"
                      >
                        <RotateCcw className="h-3 w-3" /> Revert
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(record.id)}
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

