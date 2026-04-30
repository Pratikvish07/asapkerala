import type { ReactNode } from 'react';

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-dark">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-500">{description}</p>
      </div>
      {actions ? <div className="flex w-full flex-wrap gap-3 xl:w-auto xl:justify-end">{actions}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  tone = 'default',
}: {
  label: string;
  value: string;
  tone?: 'default' | 'accent';
}) {
  return (
    <div className="card-premium p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-3 text-3xl font-bold ${tone === 'accent' ? 'text-accent' : 'text-slate-900'}`}>{value}</p>
    </div>
  );
}

export function SurfaceSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="card-premium p-5">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function ActionFeedback({
  message,
  tone = 'success',
}: {
  message?: string;
  tone?: 'success' | 'info';
}) {
  if (!message) {
    return null;
  }

  return (
    <div
      className={`rounded-lg border px-4 py-3 text-sm ${
        tone === 'success'
          ? 'border-emerald-100 bg-emerald-50 text-emerald-700'
          : 'border-blue-100 bg-blue-50 text-blue-700'
      }`}
    >
      {message}
    </div>
  );
}
