import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useHabits } from '../context/HabitContext';

export default function CalendarView({ selectedHabitId }) {
  const { habits } = useHabits();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = currentDate.toLocaleDateString('en', { month: 'long', year: 'numeric' });
  const today = new Date().toISOString().split('T')[0];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getCompletionForDay = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    if (selectedHabitId) {
      const habit = habits.find(h => h.id === selectedHabitId);
      return habit?.completions[dateStr] ? 'full' : 'none';
    }
    const total = habits.length;
    if (total === 0) return 'none';
    const completed = habits.filter(h => h.completions[dateStr]).length;
    if (completed === 0) return 'none';
    if (completed === total) return 'full';
    return 'partial';
  };

  const isToday = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return dateStr === today;
  };

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between mb-5">
        <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
          <ChevronLeft size={18} />
        </button>
        <h3 className="text-sm font-semibold">{monthName}</h3>
        <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-white/10 transition-colors">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
          <div key={d} className="text-center text-[10px] font-medium opacity-40 py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, i) => {
          if (!day) return <div key={`e-${i}`} />;
          const status = getCompletionForDay(day);
          return (
            <motion.div
              key={day}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.01 }}
              className={`aspect-square flex items-center justify-center rounded-xl text-xs font-medium transition-all cursor-default relative ${
                isToday(day) ? 'ring-2 ring-accent-400/60' : ''
              } ${
                status === 'full'
                  ? 'bg-gradient-to-br from-purple-500/40 to-blue-500/40 text-white'
                  : status === 'partial'
                  ? 'bg-accent-500/15 text-accent-300'
                  : 'hover:bg-white/5'
              }`}
            >
              {day}
              {status === 'full' && (
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full" />
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/5 justify-center">
        <div className="flex items-center gap-1.5 text-[10px] opacity-50">
          <div className="w-3 h-3 rounded bg-gradient-to-br from-purple-500/40 to-blue-500/40" />
          All done
        </div>
        <div className="flex items-center gap-1.5 text-[10px] opacity-50">
          <div className="w-3 h-3 rounded bg-accent-500/15" />
          Partial
        </div>
        <div className="flex items-center gap-1.5 text-[10px] opacity-50">
          <div className="w-3 h-3 rounded bg-white/5 border border-white/10" />
          None
        </div>
      </div>
    </div>
  );
}
