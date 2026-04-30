import { useState } from 'react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { ActionFeedback, PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import { studentAttendanceData, studentAttendanceSummary } from '../../data/mockData';

export function StudentAttendancePage() {
  const [records, setRecords] = useState(studentAttendanceData);
  const [message, setMessage] = useState('');

  const markStatus = (id: string, status: 'Present' | 'Absent' | 'Late') => {
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    setMessage(`Attendance marked as ${status}.`);
  };

  const presentCount = records.filter((r) => r.status === 'Present').length;
  const absentCount = records.filter((r) => r.status === 'Absent').length;
  const lateCount = records.filter((r) => r.status === 'Late').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Attendance"
        title="Attendance Tracker"
        description="Track your daily attendance across courses. Mark status and view monthly summaries."
      />

      <ActionFeedback message={message} />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Present Days" value={`${presentCount}`} tone="default" />
        <StatCard label="Late Days" value={`${lateCount}`} tone="accent" />
        <StatCard label="Absent Days" value={`${absentCount}`} tone="default" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <SurfaceSection title="Daily attendance records">
          <div className="space-y-3">
            {records.map((record) => (
              <div
                key={record.id}
                className="flex flex-col gap-3 rounded-xl border border-grayBorder p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-900">{record.course}</p>
                  <p className="text-sm text-slate-500">
                    {record.date} • {record.slot}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      record.status === 'Present'
                        ? 'bg-emerald-50 text-emerald-700'
                        : record.status === 'Late'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-rose-50 text-rose-700'
                    }`}
                  >
                    {record.status === 'Present' ? (
                      <CheckCircle className="h-3.5 w-3.5" />
                    ) : record.status === 'Late' ? (
                      <Clock className="h-3.5 w-3.5" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5" />
                    )}
                    {record.status}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="rounded-lg border border-grayBorder bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-emerald-50"
                      onClick={() => markStatus(record.id, 'Present')}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-grayBorder bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-amber-50"
                      onClick={() => markStatus(record.id, 'Late')}
                    >
                      Late
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-grayBorder bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-rose-50"
                      onClick={() => markStatus(record.id, 'Absent')}
                    >
                      Absent
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Monthly summary">
          <div className="space-y-4">
            {studentAttendanceSummary.map((item) => (
              <div key={item.month} className="rounded-lg border border-grayBorder bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-slate-900">{item.month}</p>
                  <p className="text-sm font-bold text-slate-900">{item.percentage}%</p>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-slate-200">
                  <div
                    className="h-2.5 rounded-full bg-primary"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {item.present} present / {item.total} total days
                </p>
              </div>
            ))}
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}

