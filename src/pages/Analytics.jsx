import { BarChart3, Trophy, Flame, CheckCircle2 } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import StatCard from '../components/StatCard';
import WeeklyChart from '../components/WeeklyChart';
import CircularProgress from '../components/CircularProgress';
import PageTransition from '../components/PageTransition';

export default function Analytics() {
  const { habits, totalHabits, completedToday, maxStreak, bestEverStreak } = useHabits();

  const totalCompletions = habits.reduce((acc, habit) => acc + Object.keys(habit.completions).length, 0);
  const averageCompletion = totalHabits > 0 ? (totalCompletions / (totalHabits * 30)) * 100 : 0; // rough 30 day avg

  return (
    <PageTransition>
      <div className="space-y-6 min-h-full">
        <div>
          <h2 className="text-2xl font-bold mb-1">Analytics</h2>
          <p className="text-sm opacity-50">Deep dive into your progress</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={CheckCircle2} label="Total Completions" value={totalCompletions} color="from-emerald-500 to-teal-500" />
          <StatCard icon={BarChart3} label="Avg Completion Rate" value={`${Math.round(averageCompletion)}%`} color="from-blue-500 to-cyan-500" />
          <StatCard icon={Flame} label="Current Max Streak" value={`${maxStreak}d`} color="from-orange-500 to-amber-500" />
          <StatCard icon={Trophy} label="Best Ever Streak" value={`${bestEverStreak}d`} color="from-purple-500 to-pink-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <WeeklyChart />
          </div>
          <div className="glass rounded-3xl p-6 flex flex-col items-center justify-center">
            <h3 className="font-semibold mb-6 opacity-80 w-full text-left">Today's Success Rate</h3>
            <CircularProgress percentage={totalHabits ? (completedToday/totalHabits)*100 : 0} size={160} strokeWidth={12} />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
