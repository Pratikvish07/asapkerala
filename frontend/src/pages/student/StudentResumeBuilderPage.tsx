import { useState, useCallback } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { studentProfileDetails } from '../../data/mockData';

type ResumeData = {
  name: string;
  linkedin: string;
  email: string;
  phone: string;
  college: string;
  summary: string;
  experience: string;
  education: string;
  skills: string;
  projects: string;
  targetRole: string;
};

const defaultData: ResumeData = {
  name: '',
  linkedin: '',
  email: '',
  phone: '',
  college: '',
  summary: '',
  experience: '',
  education: '',
  skills: '',
  projects: '',
  targetRole: '',
};

export function StudentResumeBuilderPage() {
  const [data, setData] = useState<ResumeData>(defaultData);
  const [message, setMessage] = useState('');
  const [template, setTemplate] = useState<'modern' | 'classic' | 'minimal'>('modern');

  const updateField = useCallback(
    (field: keyof ResumeData, value: string) => {
      setData((prev) => ({ ...prev, [field]: value }));
    },
    []
  );

  const autoGenerate = () => {
    setData({
      name: studentProfileDetails.name,
      linkedin: 'linkedin.com/in/athira-k',
      email: studentProfileDetails.email,
      phone: studentProfileDetails.phone,
      college: studentProfileDetails.college,
      summary:
        'Frontend learner with practical React coursework, project submissions, and strong interest in product engineering roles.',
      experience:
        '- Built dashboard flows using React and Tailwind CSS\n- Developed responsive interfaces for student portal prototypes\n- Collaborated on team projects during ASAP Kerala bootcamp',
      education: `${studentProfileDetails.college}\nB.Tech in Computer Science (Pursuing)`,
      skills: 'React, TypeScript, Tailwind CSS, SQL, Excel, Communication',
      projects:
        '- React Dashboard UI Assignment\n- Data Visualization with Tableau\n- SQL Joins Case Study',
      targetRole: 'Junior Frontend Developer / UI Engineering Trainee',
    });
    setMessage('Resume auto-generated from your student profile.');
  };

  const downloadPdf = () => {
    setMessage('Resume PDF downloaded successfully. (Simulation)');
  };

  const templateClasses = {
    modern: 'font-sans',
    classic: 'font-serif',
    minimal: 'font-mono',
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Career tools"
        title="Automatic resume builder"
        description="Enter your details or auto-generate from your profile. Preview updates live as you type."
        actions={
          <>
            <button type="button" className="btn-primary inline-flex items-center gap-2" onClick={autoGenerate}>
              <Sparkles className="h-4 w-4" />
              Auto Generate
            </button>
            <button type="button" className="btn-outline inline-flex items-center gap-2" onClick={downloadPdf}>
              <Download className="h-4 w-4" />
              Download PDF
            </button>
          </>
        }
      />

      <ActionFeedback message={message} />

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SurfaceSection title="Resume inputs">
          <div className="space-y-4">
            <input className="input-field" placeholder="Name" value={data.name} onChange={(e) => updateField('name', e.target.value)} />
            <input className="input-field" placeholder="Email" value={data.email} onChange={(e) => updateField('email', e.target.value)} />
            <input className="input-field" placeholder="Phone" value={data.phone} onChange={(e) => updateField('phone', e.target.value)} />
            <input className="input-field" placeholder="LinkedIn profile" value={data.linkedin} onChange={(e) => updateField('linkedin', e.target.value)} />
            <input className="input-field" placeholder="College / University" value={data.college} onChange={(e) => updateField('college', e.target.value)} />
            <textarea className="input-field min-h-20" placeholder="Profile summary" value={data.summary} onChange={(e) => updateField('summary', e.target.value)} />
            <textarea className="input-field min-h-20" placeholder="Experience" value={data.experience} onChange={(e) => updateField('experience', e.target.value)} />
            <textarea className="input-field min-h-20" placeholder="Education" value={data.education} onChange={(e) => updateField('education', e.target.value)} />
            <input className="input-field" placeholder="Skills (comma separated)" value={data.skills} onChange={(e) => updateField('skills', e.target.value)} />
            <textarea className="input-field min-h-20" placeholder="Projects" value={data.projects} onChange={(e) => updateField('projects', e.target.value)} />
            <input className="input-field" placeholder="Target role" value={data.targetRole} onChange={(e) => updateField('targetRole', e.target.value)} />

            <div>
              <p className="mb-2 text-sm font-medium text-slate-700">Template</p>
              <div className="flex gap-2">
                {(['modern', 'classic', 'minimal'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`rounded-lg border px-4 py-2 text-sm font-medium capitalize ${
                      template === t
                        ? 'border-primary bg-primary/10 text-primary-dark'
                        : 'border-grayBorder bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                    onClick={() => setTemplate(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </SurfaceSection>

        <SurfaceSection title="Live preview">
          <div className={`rounded-lg border border-grayBorder p-6 ${templateClasses[template]}`}>
            {data.name ? (
              <>
                <h3 className="text-2xl font-bold text-slate-900">{data.name}</h3>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                  {data.email && <span>{data.email}</span>}
                  {data.phone && <span>{data.phone}</span>}
                  {data.linkedin && <span>{data.linkedin}</span>}
                </div>

                {data.summary && (
                  <div className="mt-5">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-900">Profile Summary</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{data.summary}</p>
                  </div>
                )}

                {data.targetRole && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-900">Target Role</p>
                    <p className="mt-2 text-sm text-slate-600">{data.targetRole}</p>
                  </div>
                )}

                {data.education && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-900">Education</p>
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-600">{data.education}</p>
                  </div>
                )}

                {data.experience && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-900">Experience</p>
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-600">{data.experience}</p>
                  </div>
                )}

                {data.skills && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-900">Skills</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {data.skills.split(',').map((s) => (
                        <span key={s} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">
                          {s.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {data.projects && (
                  <div className="mt-4">
                    <p className="text-sm font-semibold uppercase tracking-wider text-slate-900">Projects</p>
                    <p className="mt-2 whitespace-pre-line text-sm text-slate-600">{data.projects}</p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-center text-sm text-slate-400">Fill in the inputs or click Auto Generate to see your resume preview.</p>
            )}
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}

