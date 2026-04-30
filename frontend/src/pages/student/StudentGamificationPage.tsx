import { useState } from 'react';
import { CheckCircle2, Gamepad2, Trophy } from 'lucide-react';
import { CoinsActivityChart } from '../../components/Charts';
import { ActionFeedback, PageHeader, StatCard, SurfaceSection } from '../../components/ui';
import { gameCards, gamificationSummary, gamificationWeeklyStats } from '../../data/mockData';

export function StudentGamificationPage() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Gamification"
        title="Entertainment management"
        description="Play Coding Hackathon, Chess, and Sudoka to complete tasks, earn coins, and track weekly performance."
      />

      <ActionFeedback message={message} tone="info" />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Coins Earned" value={`${gamificationSummary.totalCoinsEarned}`} />
        <StatCard label="Earned This Week" value={`${gamificationSummary.earnedThisWeek}`} />
        <StatCard label="Games Completed" value={`${gamificationSummary.gamesCompleted}`} />
        <StatCard label="Active Streak" value={gamificationSummary.activeStreak} tone="accent" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SurfaceSection title="Weekly coin graph">
          <CoinsActivityChart data={gamificationWeeklyStats} />
        </SurfaceSection>

        <SurfaceSection title="This week overview">
          <div className="space-y-3">
            {gamificationWeeklyStats.map((day) => (
              <div key={day.label} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-900">{day.label}</p>
                  <p className="text-sm text-slate-500">{day.gamesPlayed} games played</p>
                </div>
                <p className="text-sm font-semibold text-emerald-700">+{day.coins} coins</p>
              </div>
            ))}
          </div>
        </SurfaceSection>
      </div>

      <SurfaceSection title="Available games">
        <div className="grid gap-6 lg:grid-cols-3">
          {gameCards.map((game) => (
            <div key={game.title} className="rounded-xl border border-grayBorder bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-accent">
                  <Gamepad2 className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {game.status}
                </span>
              </div>

              <p className="mt-4 text-lg font-semibold text-slate-900">{game.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{game.note}</p>

              <div className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4">
                <div className="flex items-start gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                  <span>Task: {game.task}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Difficulty</span>
                  <span className="font-medium text-slate-900">{game.difficulty}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Duration</span>
                  <span className="font-medium text-slate-900">{game.duration}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Reward</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-orange-700">
                    <Trophy className="h-4 w-4" />
                    {game.reward}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  className="btn-primary flex-1 justify-center"
                  onClick={() => setMessage(`${game.title} started. Reward tracking and timer are active for this student flow.`)}
                >
                  Start Game
                </button>
                <button
                  type="button"
                  className="btn-outline flex-1 justify-center"
                  onClick={() => setMessage(`Task details opened for ${game.title}: ${game.task}`)}
                >
                  View Task
                </button>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
