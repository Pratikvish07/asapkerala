import { IndianRupee, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader, SurfaceSection } from '../../components/ui';
import { paymentHistory, studentFinanceStatus } from '../../data/mockData';

export function StudentFeePaymentPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Finance"
        title="Fee & Payment"
        description="Review payment history, request refunds, and track scholarship support for your active courses."
      />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <SurfaceSection title="Payment history">
          <div className="space-y-3">
            {paymentHistory.map((entry) => (
              <div key={`${entry.item}-${entry.date}`} className="flex flex-col gap-2 rounded-lg border border-grayBorder px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{entry.item}</p>
                  <p className="text-sm text-slate-500">{entry.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{entry.amount}</p>
                  <p className="text-xs text-emerald-600">{entry.status}</p>
                </div>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <div className="grid gap-6">
          <SurfaceSection title="Scholarship status">
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-700">
              <div className="flex items-center gap-2 font-semibold">
                <ShieldCheck className="h-4 w-4" />
                Scholarship update
              </div>
              <p className="mt-3">{studentFinanceStatus.scholarship}</p>
            </div>
            <div className="mt-4 rounded-lg border border-orange-100 bg-orange-50 p-4 text-sm text-orange-700">
              <div className="flex items-center gap-2 font-semibold">
                <IndianRupee className="h-4 w-4" />
                Outstanding
              </div>
              <p className="mt-3">{studentFinanceStatus.outstanding}</p>
            </div>
          </SurfaceSection>

          <SurfaceSection title="Refund request">
            <p className="text-sm text-slate-600">{studentFinanceStatus.refund}</p>
            <button type="button" className="btn-primary mt-4" onClick={() => navigate('/student/refunds')}>
              Request refund
            </button>
          </SurfaceSection>
        </div>
      </div>
    </div>
  );
}
