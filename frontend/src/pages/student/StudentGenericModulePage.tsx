import { useState } from 'react';
import { ActionFeedback, PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import { studentModuleConfigs } from '../../data/mockData';

type ModuleKey = keyof typeof studentModuleConfigs;

export function StudentGenericModulePage({ moduleKey }: { moduleKey: ModuleKey }) {
  const config = studentModuleConfigs[moduleKey];
  const [message, setMessage] = useState('');

  // Module-specific interactive states
  const [appliedInternships, setAppliedInternships] = useState<Set<number>>(new Set());
  const [placementStages, setPlacementStages] = useState<Record<number, string>>({});
  const [careerStages, setCareerStages] = useState<Set<number>>(new Set());
  const [trainingModules, setTrainingModules] = useState<Record<number, string>>({});
  const [joinedCommunities, setJoinedCommunities] = useState<Set<number>>(new Set());
  const [mentorBookings, setMentorBookings] = useState<Set<number>>(new Set());
  const [coordinatorContacts, setCoordinatorContacts] = useState<Set<number>>(new Set());

  const handleAction = (action: string, rowIndex?: number) => {
    const key = moduleKey;

    if (key === 'internships' && rowIndex !== undefined) {
      if (action === 'Apply now') {
        setAppliedInternships((prev) => new Set(prev).add(rowIndex));
        setMessage('Application submitted successfully.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    if (key === 'placements' && rowIndex !== undefined) {
      if (action === 'Track offers') {
        setPlacementStages((prev) => ({ ...prev, [rowIndex]: 'Offer received' }));
        setMessage('Offer status updated.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    if (key === 'career-path' && rowIndex !== undefined) {
      if (action === 'Open roadmap') {
        setCareerStages((prev) => new Set(prev).add(rowIndex));
        setMessage('Stage marked as complete.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    if (key === 'training-path' && rowIndex !== undefined) {
      if (action === 'Continue learning') {
        setTrainingModules((prev) => ({ ...prev, [rowIndex]: 'In progress' }));
        setMessage('Module progress updated.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    if (key === 'communities' && rowIndex !== undefined) {
      if (action === 'Join groups') {
        setJoinedCommunities((prev) => new Set(prev).add(rowIndex));
        setMessage('You have joined the community.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    if (key === 'mentors' && rowIndex !== undefined) {
      if (action === 'Book mentor') {
        setMentorBookings((prev) => new Set(prev).add(rowIndex));
        setMessage('Mentor session booked successfully.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    if (key === 'coordinators' && rowIndex !== undefined) {
      if (action === 'Contact coordinator') {
        setCoordinatorContacts((prev) => new Set(prev).add(rowIndex));
        setMessage('Coordinator contacted. Expect a response within 24 hours.');
      } else {
        setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active.`);
      }
      return;
    }

    setMessage(`Action started: ${action}. The ${config.title.toLowerCase()} workflow is now active in this demo.`);
  };

  const getRowStatus = (rowIndex: number) => {
    if (moduleKey === 'internships' && appliedInternships.has(rowIndex)) return 'Applied';
    if (moduleKey === 'placements' && placementStages[rowIndex]) return placementStages[rowIndex];
    if (moduleKey === 'career-path' && careerStages.has(rowIndex)) return 'Done';
    if (moduleKey === 'training-path' && trainingModules[rowIndex]) return trainingModules[rowIndex];
    if (moduleKey === 'communities' && joinedCommunities.has(rowIndex)) return 'Joined';
    if (moduleKey === 'mentors' && mentorBookings.has(rowIndex)) return 'Booked';
    if (moduleKey === 'coordinators' && coordinatorContacts.has(rowIndex)) return 'Contacted';
    return null;
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={config.eyebrow} title={config.title} description={config.description} />
      <ActionFeedback message={message} tone="info" />

      <div className="grid gap-4 md:grid-cols-3">
        {config.stats.map((item) => (
          <StatCard key={item.label} label={item.label} value={item.value} tone={'tone' in item ? item.tone : undefined} />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <SurfaceSection title="Key highlights">
          <div className="space-y-3 text-sm text-slate-600">
            {config.highlights.map((highlight) => (
              <div key={highlight} className="rounded-lg border border-grayBorder bg-slate-50 px-4 py-3">
                {highlight}
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Suggested actions">
          <div className="grid gap-3 sm:grid-cols-2">
            {config.actions.map((action) => (
              <button
                key={action}
                type="button"
                className="btn-outline justify-center"
                onClick={() => handleAction(action)}
              >
                {action}
              </button>
            ))}
          </div>
        </SurfaceSection>
      </div>

      <SurfaceSection title="Module snapshot">
        <div className="overflow-x-auto">
          <table className="min-w-[640px] text-left text-sm">
            <thead className="border-b border-grayBorder text-slate-500">
              <tr>
                {config.columns.map((column) => (
                  <th key={column} className="pb-3 pr-4 font-medium">
                    {column}
                  </th>
                ))}
                <th className="pb-3 pr-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {config.rows.map((row, rowIndex) => {
                const status = getRowStatus(rowIndex);
                return (
                  <tr key={row.join('-')} className="border-b border-grayBorder/70 last:border-b-0">
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`} className="py-3 pr-4 text-slate-700">
                        {cellIndex === row.length - 1 && status ? (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                            {status}
                          </span>
                        ) : (
                          cell
                        )}
                      </td>
                    ))}
                    <td className="py-3 pr-4">
                      <div className="flex flex-wrap gap-2">
                        {config.actions.slice(0, 2).map((action) => (
                          <button
                            key={action}
                            type="button"
                            className="rounded-lg border border-grayBorder bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                            onClick={() => handleAction(action, rowIndex)}
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SurfaceSection>
    </div>
  );
}

