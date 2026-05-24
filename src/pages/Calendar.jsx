import { useState } from 'react';
import { useHabits } from '../context/HabitContext';
import CalendarView from '../components/CalendarView';
import PageTransition from '../components/PageTransition';
import EmptyState from '../components/EmptyState';

export default function Calendar() {
  const { habits } = useHabits();
  const [selectedHabitId, setSelectedHabitId] = useState(null);

  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-1">Calendar</h2>
          <p className="text-sm opacity-50">Track your consistency over time</p>
        </div>

        {habits.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <CalendarView selectedHabitId={selectedHabitId} />
            </div>
            
            <div className="glass rounded-3xl p-6 h-fit">
              <h3 className="font-semibold mb-4 opacity-80">Filter by Habit</h3>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setSelectedHabitId(null)}
                  className={`flex items-center gap-3 p-3 rounded-2xl text-sm font-medium transition-all text-left ${
                    selectedHabitId === null
                      ? 'bg-accent-500/20 text-accent-400 border border-accent-500/30 shadow-lg shadow-accent-500/10'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10 opacity-70'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${selectedHabitId === null ? 'bg-accent-500/30' : 'bg-white/10'}`}>
                    🎯
                  </div>
                  All Habits
                </button>

                {habits.map(habit => (
                  <button
                    key={habit.id}
                    onClick={() => setSelectedHabitId(habit.id)}
                    className={`flex items-center gap-3 p-3 rounded-2xl text-sm font-medium transition-all text-left ${
                      selectedHabitId === habit.id
                        ? 'bg-accent-500/20 text-accent-400 border border-accent-500/30 shadow-lg shadow-accent-500/10'
                        : 'bg-white/5 border border-white/10 hover:bg-white/10 opacity-70'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${selectedHabitId === habit.id ? 'bg-accent-500/30' : 'bg-white/10'}`}>
                      {habit.icon}
                    </div>
                    <div className="flex-1 truncate">{habit.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-20">
            <EmptyState
              title="No data to show"
              description="Create some habits first to see your calendar history."
              icon="📅"
            />
          </div>
        )}
      </div>
    </PageTransition>
  );
}
