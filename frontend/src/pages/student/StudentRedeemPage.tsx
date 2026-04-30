import { useState } from 'react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { rewards } from '../../data/mockData';

export function StudentRedeemPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Redemption"
        title="Redeem coins"
        description="Coin deduction follows the requested mapping: 10 coins deduct Rs. 10."
      />

      <ActionFeedback message={message} />

      <div className="rounded-lg border border-orange-200 bg-orange-50 px-5 py-4 text-sm text-orange-700">
        10 coins = Rs. 10 deduction on eligible courses and rewards.
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {rewards.map((reward) => (
          <SurfaceSection key={reward.title} title={reward.title}>
            <div className="space-y-4">
              <p className="text-sm text-slate-600">{reward.detail}</p>
              <p className="text-lg font-bold text-slate-900">{reward.cost} coins</p>
              <button
                type="button"
                className="btn-primary w-full justify-center"
                onClick={() => setMessage(`${reward.title} redeemed successfully. Coin deduction request moved to the wallet ledger.`)}
              >
                Redeem
              </button>
            </div>
          </SurfaceSection>
        ))}
      </div>
    </div>
  );
}
