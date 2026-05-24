import { ListChecks, Flame, Trophy, Target } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import { getDailyQuote } from '../utils/quotes';
import StatCard from '../components/StatCard';
import CircularProgress from '../components/CircularProgress';
import WeeklyChart from '../components/WeeklyChart';
import EmptyState from '../components/EmptyState';
import PageTransition from '../components/PageTransition';

export default function Dashboard() {
  const { habits, totalHabits, completedToday, maxStreak, bestEverStreak } = useHabits();
  const quote = getDailyQuote();
  const todayPercent = totalHabits > 0 ? (completedToday / totalHabits) * 100 : 0;

  const stats = [
    { icon: ListChecks, label: 'Total Habits', value: totalHabits, color: 'from-purple-500 to-violet-500' },
    { icon: Target, label: 'Done Today', value: completedToday, color: 'from-blue-500 to-cyan-500' },
    { icon: Flame, label: 'Current Streak', value: `${maxStreak}d`, color: 'from-orange-500 to-amber-500' },
    { icon: Trophy, label: 'Best Streak', value: `${bestEverStreak}d`, color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <PageTransition>
      <div className="space-y-6">
        {/* Welcome + Quote */}
        <div className="glass rounded-3xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-60 h-60 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full -translate-y-1/2 translate-x-1/3" />
          <h2 className="text-2xl font-bold mb-1">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}! 👋
          </h2>
          <p className="text-sm opacity-50 mb-4">Let's make today count</p>
          <div className="glass rounded-2xl p-4 relative">
            <p className="text-sm italic opacity-70 leading-relaxed">"{quote.text}"</p>
            <p className="text-xs opacity-40 mt-2">— {quote.author}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} index={i} />
          ))}
        </div>

        {/* Progress + Chart Row */}
        {habits.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="glass rounded-3xl p-6 flex flex-col items-center justify-center">
              <h3 className="text-sm font-semibold mb-5 opacity-80">Today's Progress</h3>
              <CircularProgress percentage={todayPercent} size={140} />
              <p className="text-xs opacity-40 mt-4">{completedToday} of {totalHabits} habits completed</p>
            </div>
            <div className="lg:col-span-2">
              <WeeklyChart />
            </div>
          </div>
        ) : (
          <EmptyState
            title="No habits yet"
            description="Head over to 'My Habits' to create your first habit and start tracking!"
            icon="🚀"
          />
        )}
      </div>
    </PageTransition>
  );
}
