import { useState } from 'react';
import { CalendarDays, PlayCircle, Video } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { studentLiveClasses } from '../../data/mockData';

export function StudentLiveClassesPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Live learning"
        title="Live classes"
        description="A separate page opens for every live class action so students can view schedules, status, and join controls."
      />

      <ActionFeedback message={message} tone="info" />

      <div className="grid gap-6 lg:grid-cols-3">
        {studentLiveClasses.map((item) => (
          <SurfaceSection key={item.title} title={item.title}>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                  <Video className="h-5 w-5" />
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  item.status === 'Live now' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'
                }`}>
                  {item.status}
                </span>
              </div>
              <p className="text-sm text-slate-600">Mentor: {item.mentor}</p>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays className="h-4 w-4 text-primary-dark" />
                <span>{item.slot}</span>
              </div>
              <button
                type="button"
                className="btn-primary w-full justify-center gap-2"
                onClick={() => setMessage(`${item.actionLabel} opened for ${item.title}. Student access is ready in this demo flow.`)}
              >
                <PlayCircle className="h-4 w-4" />
                {item.actionLabel}
              </button>
            </div>
          </SurfaceSection>
        ))}
      </div>
    </div>
  );
}
