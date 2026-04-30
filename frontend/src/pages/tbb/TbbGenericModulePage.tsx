import { useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { ActionFeedback, PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import type { ModuleConfig } from '../../data/siteData';

type FormValues = Record<string, string>;

function renderField(
  field: ModuleConfig['fields'][number],
  value: string,
  onChange: (val: string) => void
) {
  if (field.type === 'textarea') {
    return (
      <textarea
        className="input-field min-h-28"
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  if (field.type === 'select') {
    return (
      <select className="input-field" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select option</option>
        {field.options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }

  if (field.type === 'toggle') {
    const enabled = value === 'Enabled';
    return (
      <button
        type="button"
        onClick={() => onChange(enabled ? 'Disabled' : 'Enabled')}
        className={`flex w-full items-center justify-between rounded-lg border px-4 py-3 transition ${
          enabled ? 'border-emerald-200 bg-emerald-50' : 'border-grayBorder bg-white'
        }`}
      >
        <span className="text-sm text-slate-600">{field.helper ?? 'Toggle this option'}</span>
        <span
          className={`relative inline-flex h-6 w-11 rounded-full transition-colors ${
            enabled ? 'bg-primary' : 'bg-slate-300'
          }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
              enabled ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </span>
      </button>
    );
  }

  if (field.type === 'file') {
    return (
      <div className="space-y-2">
        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-grayBorder bg-slate-50 px-4 py-3 hover:bg-slate-100">
          <Plus className="h-5 w-5 text-slate-400" />
          <span className="text-sm text-slate-600">{value || 'Click to choose a file'}</span>
          <input
            type="file"
            className="hidden"
            onChange={(e) => onChange(e.target.files?.[0]?.name ?? '')}
          />
        </label>
        {field.helper ? <p className="text-xs text-slate-500">{field.helper}</p> : null}
      </div>
    );
  }

  const inputType =
    field.type === 'number'
      ? 'number'
      : field.type === 'date'
        ? 'date'
        : field.type === 'time'
          ? 'time'
          : field.type === 'url'
            ? 'url'
            : 'text';

  return (
    <input
      className="input-field"
      type={inputType}
      placeholder={field.placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function TbbGenericModulePage({ config }: { config: ModuleConfig }) {
  const Icon = config.icon;
  const [rows, setRows] = useState<string[][]>(config.rows);
  const [formValues, setFormValues] = useState<FormValues>(() => {
    const initial: FormValues = {};
    config.fields.forEach((f) => {
      initial[f.label] = f.type === 'toggle' ? 'Disabled' : '';
    });
    return initial;
  });
  const [message, setMessage] = useState('');

  const updateField = (label: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [label]: value }));
  };

  const handleSubmit = () => {
    if (config.fields.length === 0) {
      setMessage('This module does not have configurable fields.');
      return;
    }

    const emptyFields = config.fields.filter(
      (f) => !formValues[f.label]?.trim() && f.type !== 'toggle'
    );
    if (emptyFields.length > 0) {
      setMessage(`Please fill in: ${emptyFields.map((f) => f.label).join(', ')}`);
      return;
    }

    const newRow = config.fields.map((f) => formValues[f.label] || '-');

    while (newRow.length < config.columns.length) {
      newRow.push('');
    }

    setRows((prev) => [...prev, newRow]);
    setMessage(`${config.actions[0] ?? 'Item'} added successfully.`);

    const reset: FormValues = {};
    config.fields.forEach((f) => {
      reset[f.label] = f.type === 'toggle' ? 'Disabled' : '';
    });
    setFormValues(reset);
  };

  const tableGridStyle = {
    gridTemplateColumns: `repeat(${config.columns.length || 1}, minmax(0, 1fr))`,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="TBB Module"
        title={config.title}
        description={config.description}
        actions={
          <>
            <button
              type="button"
              className="btn-primary inline-flex items-center gap-2"
              onClick={handleSubmit}
            >
              <Plus className="h-4 w-4" />
              {config.actions[0] ?? 'Create'}
            </button>
            {config.slug === 'upload-bulk-dashboard' ? (
              <a
                href="/templates/students-template.csv"
                download
                className="inline-flex items-center gap-2 rounded-lg border border-grayBorder px-4 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <Download className="h-4 w-4" />
                Download template
              </a>
            ) : (
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-grayBorder px-4 py-2.5 font-semibold text-slate-700 transition hover:bg-slate-50"
                onClick={() => setMessage('Export started. CSV will download shortly.')}
              >
                <Download className="h-4 w-4" />
                Export
              </button>
            )}
          </>
        }
      />

      <ActionFeedback message={message} tone="info" />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {config.stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} tone={stat.tone} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SurfaceSection title="Create / update form">
          <div className="grid gap-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
              <Icon className="h-3.5 w-3.5" />
              {config.actions.join(' • ')}
            </div>
            <button
              type="button"
              className="btn-primary inline-flex w-fit items-center gap-2"
              onClick={handleSubmit}
            >
              <Plus className="h-4 w-4" />
              {config.actions[0] ?? 'Create'}
            </button>
            {config.fields.map((field) => (
              <div key={field.label}>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  {field.label}
                </label>
                {renderField(
                  field,
                  formValues[field.label] ?? '',
                  (v) => updateField(field.label, v)
                )}
                {field.helper && field.type !== 'toggle' ? (
                  <p className="mt-2 text-xs text-slate-500">{field.helper}</p>
                ) : null}
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Data preview">
          {config.columns.length ? (
            <div className="overflow-hidden rounded-lg border border-grayBorder">
              <div
                className="grid bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500"
                style={tableGridStyle}
              >
                {config.columns.map((column) => (
                  <div key={column}>{column}</div>
                ))}
              </div>
              <div className="divide-y divide-grayBorder">
                {rows.map((row, index) => (
                  <div
                    key={`${row[0]}-${index}`}
                    className="grid px-4 py-4 text-sm text-slate-600"
                    style={tableGridStyle}
                  >
                    {row.map((cell, cellIndex) => (
                      <div key={`${cell}-${cellIndex}`} className="pr-4">
                        {cell}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-grayBorder px-4 py-8 text-sm text-slate-500">
              This module is represented through dedicated analytics cards instead of a static table.
            </div>
          )}
        </SurfaceSection>
      </div>
    </div>
  );
}
