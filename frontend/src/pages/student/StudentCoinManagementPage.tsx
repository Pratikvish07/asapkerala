import { PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import { coinTransactions } from '../../data/mockData';

export function StudentCoinManagementPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Wallet"
        title="Coin management"
        description="Track how many coins were earned through games, tests, and student activity."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Total coins" value="145" />
        <StatCard label="Earned this week" value="32" />
        <StatCard label="Redeemed this month" value="10" tone="accent" />
      </div>

      <SurfaceSection title="Recent transactions">
        <div className="space-y-3">
          {coinTransactions.map((transaction) => (
            <div key={`${transaction.date}-${transaction.activity}`} className="flex flex-col gap-2 rounded-lg border border-grayBorder px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{transaction.activity}</p>
                <p className="text-sm text-slate-500">{transaction.date}</p>
              </div>
              <div className="text-sm text-slate-600">
                {transaction.type} | {transaction.coins}
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
