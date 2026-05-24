import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useHabits } from '../context/HabitContext';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-strong rounded-xl px-4 py-2.5 text-xs shadow-xl">
      <p className="font-semibold mb-1">{label}</p>
      <p className="opacity-70">{payload[0].value} of {payload[0].payload.total} completed</p>
    </div>
  );
};

export default function WeeklyChart() {
  const { getWeeklyData } = useHabits();
  const { theme } = useTheme();
  const data = getWeeklyData();
  const textColor = theme === 'dark' ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';

  return (
    <div className="glass rounded-3xl p-6">
      <h3 className="text-sm font-semibold mb-5 opacity-80">Weekly Progress</h3>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="25%">
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 11 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: textColor, fontSize: 11 }} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(139,92,246,0.08)', radius: 8 }} />
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <Bar dataKey="completed" fill="url(#barGrad)" radius={[8, 8, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
