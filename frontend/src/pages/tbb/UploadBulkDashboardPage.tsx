import { useState, useRef } from 'react';
import {
  CheckCircle2,
  Download,
  Edit3,
  FileSpreadsheet,
  Save,
  Search,
  Trash2,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui';

export type BulkRecord = {
  id: string;
  name: string;
  mobile: string;
  batch: string;
  course: string;
  institute: string;
};

const initialRecords: BulkRecord[] = [
  { id: 'BUL-1001', name: 'Athira K', mobile: '9895001001', batch: 'GAI-KLM-0426', course: 'Generative AI & Prompt Engineering', institute: 'CET Trivandrum' },
  { id: 'BUL-1002', name: 'Nikhil P', mobile: '9895001002', batch: 'MED-TVM-0426', course: 'Medical Coding & Billing Analyst', institute: 'Model Engineering College' },
  { id: 'BUL-1003', name: 'Sandra J', mobile: '9895001003', batch: 'FSJ-KKD-0526', course: 'Full Stack Development with MERN', institute: 'St. Teresa College' },
];

function generateId() {
  return `BUL-${Math.floor(1000 + Math.random() * 9000)}`;
}

function parseCSV(text: string): Omit<BulkRecord, 'id'>[] {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];
  const rows: Omit<BulkRecord, 'id'>[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const parts = line.split(',');
    if (parts.length >= 5) {
      rows.push({
        name: parts[0]?.trim() ?? '',
        mobile: parts[1]?.trim() ?? '',
        batch: parts[2]?.trim() ?? '',
        course: parts[3]?.trim() ?? '',
        institute: parts[4]?.trim() ?? '',
      });
    }
  }
  return rows;
}

export function UploadBulkDashboardPage() {
  const [records, setRecords] = useState<BulkRecord[]>(initialRecords);
  const [fileName, setFileName] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<BulkRecord>>({});
  const fileRef = useRef<HTMLInputElement>(null);

  const failedCount = 0;
  const rowsInQueue = records.length;

  const filteredRecords = records.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.mobile.includes(search) ||
      r.batch.toLowerCase().includes(search.toLowerCase()) ||
      r.institute.toLowerCase().includes(search.toLowerCase())
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.csv') && !file.name.endsWith('.xlsx') && !file.name.endsWith('.xls')) {
      setMessage('Please upload a .csv or .xlsx file.');
      return;
    }

    setFileName(file.name);
    setMessage('');

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = String(event.target?.result ?? '');
      const parsed = parseCSV(text);
      if (parsed.length === 0) {
        setMessage('No valid rows found in the uploaded file.');
        return;
      }
      const newRecords = parsed.map((p) => ({ ...p, id: generateId() }));
      setRecords((prev) => [...newRecords, ...prev]);
      setMessage(`${newRecords.length} record(s) imported successfully.`);
      setTimeout(() => setMessage(''), 4000);
    };
    reader.readAsText(file);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this record?')) {
      setRecords((prev) => prev.filter((r) => r.id !== id));
      if (editingId === id) {
        setEditingId(null);
        setEditForm({});
      }
    }
  };

  const startEdit = (record: BulkRecord) => {
    setEditForm({ ...record });
    setEditingId(record.id);
  };

  const saveEdit = () => {
    if (!editingId) return;
    setRecords((prev) =>
      prev.map((r) =>
        r.id === editingId ? { ...r, ...editForm } as BulkRecord : r
      )
    );
    setEditingId(null);
    setEditForm({});
    setMessage('Record updated successfully.');
    setTimeout(() => setMessage(''), 3000);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const updateEditField = (field: keyof BulkRecord, value: string) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Bulk Import"
        title="Upload Bulk Dashboard"
        description="Import large user and learner datasets through spreadsheet uploads with validation summaries."
        actions={
          <a
            href="/templates/students-template.csv"
            download
            className="btn-outline inline-flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download CSV template
          </a>
        }
      />

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Max upload size" value="20 MB" />
        <StatCard label="Rows in queue" value={String(rowsInQueue)} />
        <StatCard label="Failed rows" value={String(failedCount)} tone="accent" />
      </div>

      {/* Upload Section */}
      <section className="card-premium p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
            <Upload className="h-5 w-5 text-primary-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Upload Student Data</h3>
            <p className="text-xs text-slate-500">Accepted: .csv, .xlsx, .xls up to 20 MB</p>
          </div>
        </div>

        {message ? (
          <div
            className={`mt-4 flex items-center gap-2 rounded-lg px-4 py-3 text-sm ${
              message.includes('success') || message.includes('imported')
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                : 'border border-orange-200 bg-orange-50 text-orange-700'
            }`}
          >
            {message.includes('success') || message.includes('imported') ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            {message}
          </div>
        ) : null}

        <div className="mt-5">
          <label
            htmlFor="bulk-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-grayBorder bg-slate-50 px-6 py-10 transition hover:border-primary-300 hover:bg-primary-50"
          >
            <FileSpreadsheet className="h-10 w-10 text-primary-400" />
            <p className="mt-3 text-sm font-semibold text-slate-700">
              {fileName ? fileName : 'Click to upload or drag and drop'}
            </p>
            <p className="mt-1 text-xs text-slate-500">CSV, XLSX up to 20 MB</p>
            <input
              id="bulk-upload"
              ref={fileRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>

        <div className="mt-4 rounded-lg bg-primary-50 p-4">
          <p className="text-sm font-semibold text-primary-700">Template fields</p>
          <p className="mt-2 text-xs text-slate-600">
            Name, Mobile Number, Batch, Course, Institute / College / Office name
          </p>
        </div>
      </section>

      {/* Records List */}
      <section className="card-premium p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Imported Records</h3>
            <p className="text-xs text-slate-500">View, edit, and delete uploaded student records.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
            />
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-lg border border-grayBorder">
          <div
            className="grid bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
            style={{ gridTemplateColumns: '1fr 1fr 1fr 1.5fr 1.2fr 1.6fr' }}
          >
            <div>Name</div>
            <div>Mobile Number</div>
            <div>Batch</div>
            <div>Course</div>
            <div>Institute</div>
            <div>Actions</div>
          </div>
          <div className="divide-y divide-grayBorder">
            {filteredRecords.length === 0 ? (
              <div className="px-4 py-8 text-center text-sm text-slate-500">No records found. Upload a CSV to get started.</div>
            ) : (
              filteredRecords.map((record) => (
                <div
                  key={record.id}
                  className="grid items-center px-4 py-4 text-sm text-slate-600"
                  style={{ gridTemplateColumns: '1fr 1fr 1fr 1.5fr 1.2fr 1.6fr' }}
                >
                  {editingId === record.id ? (
                    <>
                      <div className="pr-2">
                        <input
                          className="input-field text-xs py-1.5"
                          value={editForm.name ?? ''}
                          onChange={(e) => updateEditField('name', e.target.value)}
                        />
                      </div>
                      <div className="pr-2">
                        <input
                          className="input-field text-xs py-1.5"
                          value={editForm.mobile ?? ''}
                          onChange={(e) => updateEditField('mobile', e.target.value)}
                        />
                      </div>
                      <div className="pr-2">
                        <input
                          className="input-field text-xs py-1.5"
                          value={editForm.batch ?? ''}
                          onChange={(e) => updateEditField('batch', e.target.value)}
                        />
                      </div>
                      <div className="pr-2">
                        <input
                          className="input-field text-xs py-1.5"
                          value={editForm.course ?? ''}
                          onChange={(e) => updateEditField('course', e.target.value)}
                        />
                      </div>
                      <div className="pr-2">
                        <input
                          className="input-field text-xs py-1.5"
                          value={editForm.institute ?? ''}
                          onChange={(e) => updateEditField('institute', e.target.value)}
                        />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={saveEdit}
                          className="inline-flex items-center gap-1 rounded-lg bg-primary-500 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-primary-600"
                        >
                          <Save className="h-3 w-3" /> Save
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                        >
                          <X className="h-3 w-3" /> Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="pr-2 font-semibold text-slate-900">{record.name}</div>
                      <div className="pr-2">{record.mobile}</div>
                      <div className="pr-2">
                        <span className="rounded-full bg-primary-50 px-2 py-0.5 text-xs font-semibold text-primary-600">
                          {record.batch}
                        </span>
                      </div>
                      <div className="pr-2 text-xs">{record.course}</div>
                      <div className="pr-2">{record.institute}</div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => startEdit(record)}
                          className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
                        >
                          <Edit3 className="h-3 w-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(record.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

