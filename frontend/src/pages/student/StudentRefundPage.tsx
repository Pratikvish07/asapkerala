import { useState } from 'react';
import { Building2, CreditCard, ShieldCheck } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { refundRequests } from '../../data/mockData';

export function StudentRefundPage() {
  const [paymentMode, setPaymentMode] = useState<'upi' | 'bank'>('upi');
  const [message, setMessage] = useState('');
  const approvedRequest = refundRequests.find((request) => request.status === 'Approved');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Finance"
        title="Refund management"
        description="Students can raise a refund ticket, wait for admin approval, and then submit UPI ID or bank details for payment."
      />

      <ActionFeedback message={message} />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SurfaceSection title="Raise a refund ticket">
          <div className="space-y-4">
            <input className="input-field" placeholder="Order ID" />
            <input className="input-field" placeholder="Course or item name" />
            <select className="input-field">
              <option>Select refund reason</option>
              <option>Purchased wrong course</option>
              <option>Duplicate payment</option>
              <option>Course issue</option>
              <option>Other payment issue</option>
            </select>
            <textarea className="input-field min-h-32" placeholder="Explain why you are requesting a refund" />
            <button
              type="button"
              className="btn-primary"
              onClick={() => setMessage('Refund ticket submitted successfully. The request is now waiting for admin approval.')}
            >
              Submit refund ticket
            </button>
          </div>
        </SurfaceSection>

        <SurfaceSection title="Refund workflow">
          <div className="space-y-3 text-sm text-slate-600">
            <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
              1. Student raises a refund ticket from the portal.
            </div>
            <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
              2. Admin reviews and approves or rejects the request.
            </div>
            <div className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
              3. If approved, student adds UPI ID or bank details for payment.
            </div>
            <div className="rounded-lg border border-emerald-100 bg-emerald-50 px-4 py-3 text-emerald-700">
              4. Finance team processes refund payment after payout details are submitted.
            </div>
          </div>
        </SurfaceSection>
      </div>

      {approvedRequest ? (
        <SurfaceSection title="Approved refund payout details">
          <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <p className="text-sm font-semibold text-emerald-700">Admin approved</p>
                <p className="mt-2 font-semibold text-slate-900">{approvedRequest.item}</p>
                <p className="mt-2 text-sm text-slate-600">
                  Ticket {approvedRequest.id} | Amount Rs. {approvedRequest.amount.toLocaleString()}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Approved by {approvedRequest.approvedBy} on {approvedRequest.resolvedOn}
                </p>
                <p className="mt-2 text-sm text-emerald-700">{approvedRequest.payoutStatus}</p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
                    paymentMode === 'upi'
                      ? 'border-primary bg-primary/10 text-primary-dark'
                      : 'border-grayBorder bg-white text-slate-700'
                  }`}
                  onClick={() => setPaymentMode('upi')}
                >
                  <CreditCard className="mr-2 inline h-4 w-4" />
                  Connect with UPI ID
                </button>
                <button
                  type="button"
                  className={`rounded-lg border px-4 py-3 text-sm font-semibold ${
                    paymentMode === 'bank'
                      ? 'border-primary bg-primary/10 text-primary-dark'
                      : 'border-grayBorder bg-white text-slate-700'
                  }`}
                  onClick={() => setPaymentMode('bank')}
                >
                  <Building2 className="mr-2 inline h-4 w-4" />
                  Add bank details
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-grayBorder p-5">
              {paymentMode === 'upi' ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <CreditCard className="h-4 w-4 text-primary-dark" />
                    UPI payout details
                  </div>
                  <input className="input-field" placeholder="Full name" />
                  <input className="input-field" placeholder="UPI ID (example@upi)" />
                  <input className="input-field" placeholder="Mobile number linked to UPI" />
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setMessage('UPI details submitted successfully. Finance team can now process the approved refund.')}
                  >
                    Submit UPI details
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Building2 className="h-4 w-4 text-primary-dark" />
                    Bank payout details
                  </div>
                  <input className="input-field" placeholder="Account holder name" />
                  <input className="input-field" placeholder="Bank name" />
                  <input className="input-field" placeholder="Account number" />
                  <input className="input-field" placeholder="IFSC code" />
                  <input className="input-field" placeholder="Branch name" />
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setMessage('Bank details submitted successfully. Finance team can now process the approved refund.')}
                  >
                    Submit bank details
                  </button>
                </div>
              )}
            </div>
          </div>
        </SurfaceSection>
      ) : null}

      <SurfaceSection title="Existing refund tickets">
        <div className="space-y-4">
          {refundRequests.map((request) => (
            <div key={request.id} className="rounded-xl border border-grayBorder p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-semibold text-slate-900">{request.item}</p>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        request.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-700'
                      }`}
                    >
                      {request.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">Reason: {request.reason}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    {request.id} | Order {request.orderId} | Rs. {request.amount.toLocaleString()}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Requested on {request.requestedOn}
                    {request.resolvedOn ? ` | Approved on ${request.resolvedOn}` : ''}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-700">{request.payoutStatus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
