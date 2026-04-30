import { ReceiptText } from 'lucide-react';
import { PageHeader, SurfaceSection } from '../../components/ui';
import { paymentHistory } from '../../data/mockData';

export function StudentPaymentHistoryPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Finance"
        title="Payment history"
        description="Dedicated payment history page with order ID, invoice reference, purchased items, and status tracking."
      />

      <SurfaceSection title="All transactions">
        <div className="space-y-4">
          {paymentHistory.map((entry) => (
            <div key={entry.id} className="rounded-xl border border-grayBorder p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                    <ReceiptText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{entry.item}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      Order {entry.id} | Invoice {entry.invoiceId} | {entry.date}
                    </p>
                    <p className="mt-2 text-sm text-slate-600">{entry.items.join(', ')}</p>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-lg font-bold text-slate-900">Rs. {entry.amount.toLocaleString()}</p>
                  <p className={`mt-1 text-sm font-semibold ${entry.status === 'Refunded' ? 'text-orange-700' : 'text-emerald-700'}`}>
                    {entry.status}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
