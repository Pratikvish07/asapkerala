import { useMemo, useState } from 'react';
import { PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import { getRegistrationRecords, type RegistrationRecord, updateRegistrationStatus } from '../../contexts/AuthContext';

export function StudentApprovalPage() {
  const [records, setRecords] = useState<RegistrationRecord[]>(() => getRegistrationRecords());

  const counts = useMemo(() => {
    return {
      pending: records.filter((item) => item.status === 'pending').length,
      approved: records.filter((item) => item.status === 'approved').length,
      rejected: records.filter((item) => item.status === 'rejected').length,
    };
  }, [records]);

  const updateStatus = (id: string, status: RegistrationRecord['status']) => {
    setRecords(updateRegistrationStatus(id, status));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Approval management"
        title="Student approvals from website registration"
        description="These records are written by the registration page. Use the authorize actions below to approve, reject, or send them back to pending."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Pending" value={String(counts.pending)} tone="accent" />
        <StatCard label="Approved" value={String(counts.approved)} />
        <StatCard label="Rejected" value={String(counts.rejected)} />
      </div>

      <SurfaceSection title="Registration queue">
        <div className="space-y-4">
          {records.map((record) => (
            <div key={record.id} className="rounded-lg border border-grayBorder p-4">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  <Info label="Name" value={record.name} />
                  <Info label="Email" value={record.email} />
                  <Info label="Phone" value={record.phone} />
                  <Info label="College" value={record.college} />
                  <Info label="Course" value={record.course} />
                  <Info label="Aadhaar" value={record.aadhaar} />
                </div>
                <div className="min-w-[240px]">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      record.status === 'approved'
                        ? 'bg-emerald-50 text-emerald-700'
                        : record.status === 'rejected'
                          ? 'bg-red-50 text-red-700'
                          : 'bg-orange-50 text-orange-700'
                    }`}
                  >
                    {record.status}
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" className="btn-primary" onClick={() => updateStatus(record.id, 'approved')}>
                      Approve
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-grayBorder px-4 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50"
                      onClick={() => updateStatus(record.id, 'pending')}
                    >
                      Pending
                    </button>
                    <button
                      type="button"
                      className="rounded-lg border border-red-200 px-4 py-2.5 font-semibold text-red-600 transition hover:bg-red-50"
                      onClick={() => updateStatus(record.id, 'rejected')}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm text-slate-700">{value}</p>
    </div>
  );
}
