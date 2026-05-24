import { motion } from 'framer-motion';
import { Check, Edit2, Trash2, Flame } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import confetti from 'canvas-confetti';

export default function HabitCard({ habit, onEdit, index = 0 }) {
  const { toggleCompletion, isCompletedToday, getStreak, deleteHabit } = useHabits();
  const completed = isCompletedToday(habit);
  const streak = getStreak(habit);

  const handleComplete = () => {
    const wasCompleted = completed;
    toggleCompletion(habit.id);
    if (!wasCompleted) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#a855f7', '#3b82f6', '#6366f1', '#8b5cf6'],
      });
    }
  };

  const categoryColors = {
    Health: 'from-rose-500 to-pink-500',
    Study: 'from-blue-500 to-cyan-500',
    Fitness: 'from-orange-500 to-amber-500',
    Productivity: 'from-violet-500 to-purple-500',
    Personal: 'from-emerald-500 to-teal-500',
  };

  const progressPercent = Math.min((streak / 30) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`glass rounded-3xl p-5 relative overflow-hidden group transition-all duration-300 ${completed ? 'ring-2 ring-emerald-400/30' : ''}`}
    >
      {completed && (
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${categoryColors[habit.category] || 'from-purple-500 to-blue-500'} flex items-center justify-center text-xl shadow-lg`}>
            {habit.icon}
          </div>
          <div>
            <h3 className={`font-semibold text-base ${completed ? 'line-through opacity-60' : ''}`}>
              {habit.name}
            </h3>
            <span className={`inline-block mt-1 text-[10px] font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gradient-to-r ${categoryColors[habit.category] || 'from-purple-500 to-blue-500'} text-white/90`}>
              {habit.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(habit)} className="p-2 rounded-xl hover:bg-white/10 transition-colors" title="Edit">
            <Edit2 size={14} />
          </button>
          <button onClick={() => deleteHabit(habit.id)} className="p-2 rounded-xl hover:bg-red-500/20 text-red-400 transition-colors" title="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <Flame size={14} className="text-orange-400" />
        <span className="text-xs font-medium">{streak} day streak</span>
        {streak >= 7 && <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-orange-500/20 text-orange-300">🔥</span>}
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-[11px] mb-1.5 opacity-60">
          <span>Progress</span>
          <span>{Math.round(progressPercent)}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`h-full rounded-full bg-gradient-to-r ${categoryColors[habit.category] || 'from-purple-500 to-blue-500'}`}
          />
        </div>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleComplete}
        className={`w-full py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
          completed
            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
            : 'bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40'
        }`}
      >
        <Check size={16} />
        {completed ? 'Completed!' : 'Mark Complete'}
      </motion.button>
    </motion.div>
  );
}
