import { ShieldCheck, Smartphone, UserCircle2 } from 'lucide-react';
import { useState } from 'react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { activeCourseList, studentProfileDetails } from '../../data/mockData';

export function StudentProfilePage() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Student portal"
        title="Profile"
        description="Review personal details, edit key contact information with OTP verification, and see your active course list."
      />

      <ActionFeedback message={message} tone="info" />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SurfaceSection title="Personal details">
          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
              <UserCircle2 className="h-10 w-10 text-primary-dark" />
              <div>
                <p className="font-semibold text-slate-900">{studentProfileDetails.name}</p>
                <p>{studentProfileDetails.email}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Mini label="Phone" value={studentProfileDetails.phone} />
              <Mini label="College" value={studentProfileDetails.college} />
              <Mini label="District" value={studentProfileDetails.district} />
              <Mini label="Aadhaar" value={studentProfileDetails.aadhaar} />
            </div>
            <button
              type="button"
              className="btn-primary inline-flex items-center gap-2"
              onClick={() => setMessage('OTP sent successfully. Student can now continue profile editing after verification.')}
            >
              <Smartphone className="h-4 w-4" />
              Edit with OTP
            </button>
          </div>
        </SurfaceSection>

        <div className="grid gap-6">
          <SurfaceSection title="Active course list">
            <div className="space-y-3">
              {activeCourseList.map((course) => (
                <div key={course} className="flex items-center justify-between rounded-lg border border-grayBorder px-4 py-3">
                  <p className="font-semibold text-slate-900">{course}</p>
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">Active</span>
                </div>
              ))}
            </div>
          </SurfaceSection>

          <SurfaceSection title="Verification">
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-4 w-4" />
                OTP-enabled profile edits
              </div>
              <p className="mt-3">Phone number and email changes are protected with OTP confirmation before they are saved.</p>
            </div>
          </SurfaceSection>
        </div>
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-grayBorder p-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
      <p className="mt-2 text-sm text-slate-700">{value}</p>
    </div>
  );
}
