import { useState } from 'react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { doubtRequests } from '../../data/mockData';

export function StudentDoubtPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support"
        title="Assignment doubt support"
        description="Raise assignment-related doubts and review responses from mentors and coordinators."
      />

      <ActionFeedback message={message} />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <SurfaceSection title="Create a request">
          <div className="space-y-4">
            <input className="input-field" placeholder="Topic" />
            <textarea className="input-field min-h-32" placeholder="Describe your doubt" />
            <select className="input-field">
              <option>Priority</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setMessage('Support request created successfully. A mentor or coordinator will respond in the student portal queue.')}
            >
              Request TBB support
            </button>
          </div>
        </SurfaceSection>

        <SurfaceSection title="Current requests">
          <div className="space-y-3">
            {doubtRequests.map((request) => (
              <div key={request.topic} className="rounded-lg border border-grayBorder px-4 py-4">
                <p className="font-semibold text-slate-900">{request.topic}</p>
                <p className="mt-2 text-sm text-slate-500">
                  Mentor: {request.mentor} | Priority: {request.priority}
                </p>
              </div>
            ))}
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}
