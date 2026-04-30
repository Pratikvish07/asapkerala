import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
} from 'recharts';

export type TimelineData = Array<{ label: string; value: number }>;

export function CourseProgressChart({ data }: { data: TimelineData }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
        <XAxis dataKey="label" stroke="#64748B" fontSize={12} />
        <YAxis stroke="#64748B" fontSize={12} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#165C3F"
          strokeWidth={3}
          dot={{ fill: '#E65100', strokeWidth: 2 }}
          activeDot={{ r: 8, fill: '#165C3F' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function LeaderboardBarChart({ data }: { data: Array<{ name: string; points: number; rank: number }> }) {
  const COLORS = ['#165C3F', '#E65100', '#C8A456', '#3D9E6F', '#0F3D29'];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data.slice(0,5)}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
        <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
        <YAxis stroke="#64748B" fontSize={11} />
        <Tooltip />
        <Bar dataKey="points" radius={[4,4,0,0]}>
{data.slice(0,5).map((_, idx) => (
            <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ReportPieOrBar({ title, metrics }: { title: string; metrics: string[] }) {
  // Parse metrics for demo
  const demoData = metrics.map((m, i) => ({ name: m.split(':')[0], value: Math.floor(Math.random() * 1000) + 100, fill: `hsl(${i * 60}, 70%, 50%)` }));

  return (
    <div className="h-64">
      <p className="mb-3 text-sm font-semibold text-slate-700">{title}</p>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={demoData.slice(0,4)}>
          <Bar dataKey="value" radius={4} />
          <XAxis dataKey="name" fontSize={10} stroke="#64748B" />
          <Tooltip />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DualLineActivityChart({
  data,
}: {
  data: Array<{ label: string; active: number; newLearners: number }>;
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="label" stroke="#64748B" fontSize={12} />
        <YAxis stroke="#64748B" fontSize={12} />
        <Tooltip />
        <Line type="monotone" dataKey="active" stroke="#2563EB" strokeWidth={3} dot={{ fill: '#2563EB', r: 3 }} />
        <Line type="monotone" dataKey="newLearners" stroke="#22C55E" strokeWidth={3} dot={{ fill: '#22C55E', r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function DonutBreakdownChart({
  data,
  centerValue,
  centerLabel,
}: {
  data: Array<{ name: string; value: number; color: string }>;
  centerValue: string;
  centerLabel: string;
}) {
  return (
    <div className="relative h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={98} paddingAngle={2}>
            {data.map((item) => (
              <Cell key={item.name} fill={item.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
        <p className="text-3xl font-bold text-slate-900">{centerValue}</p>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{centerLabel}</p>
      </div>
    </div>
  );
}

export function CoinsActivityChart({
  data,
}: {
  data: Array<{ label: string; coins: number; gamesPlayed: number }>;
}) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
        <XAxis dataKey="label" stroke="#64748B" fontSize={12} />
        <YAxis stroke="#64748B" fontSize={12} />
        <Tooltip />
        <Bar dataKey="coins" fill="#165C3F" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

