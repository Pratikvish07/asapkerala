import { useState } from 'react';
import { Clock3, PlayCircle, Video } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { demoVideos } from '../../data/mockData';

export function StudentDemoVideosPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Preview learning"
        title="Demo Video"
        description="Watch sample course videos before entering a full class or joining your next live learning session."
      />

      <ActionFeedback message={message} tone="info" />

      <SurfaceSection title="Available demo videos">
        <div className="grid gap-6 lg:grid-cols-3">
          {demoVideos.map((video) => (
            <div key={video.title} className="rounded-lg border border-grayBorder bg-white p-4 shadow-sm">
              <div className="flex aspect-video items-center justify-center rounded-lg bg-[linear-gradient(135deg,#E8F5EE_0%,#E7EBFF_100%)]">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary-dark shadow">
                  <PlayCircle className="h-8 w-8" />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{video.title}</p>
                  <p className="mt-1 text-sm text-slate-500">Trainer: {video.trainer}</p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                  <Video className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">{video.summary}</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock3 className="h-4 w-4" />
                  <span>{video.duration}</span>
                </div>
                <button
                  type="button"
                  className="btn-primary inline-flex items-center gap-2"
                  onClick={() => setMessage(`${video.title} opened in preview mode. Student can now watch the demo.`)}
                >
                  <PlayCircle className="h-4 w-4" />
                  Watch demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
