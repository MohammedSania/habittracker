import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getHabits, saveHabits } from '../utils/storage';

const HabitContext = createContext();

const CATEGORIES = ['Health', 'Study', 'Fitness', 'Productivity', 'Personal'];

const CATEGORY_ICONS = {
  Health: '❤️', Study: '📚', Fitness: '💪', Productivity: '⚡', Personal: '🌟',
};

const HABIT_ICONS = ['🏃', '📖', '💧', '🧘', '✍️', '🎯', '💤', '🥗', '🎵', '🧠', '🚴', '🏋️', '📝', '🌅', '🍎', '💊', '🧹', '🎨', '📱', '🌿'];

function calculateStreak(completions) {
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 365; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    if (completions[key]) streak++;
    else break;
  }
  return streak;
}

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = getHabits();
    setHabits(stored);
    setTimeout(() => setLoading(false), 800);
  }, []);

  useEffect(() => {
    if (!loading) saveHabits(habits);
  }, [habits, loading]);

  const addHabit = useCallback((habit) => {
    const newHabit = {
      id: crypto.randomUUID(),
      name: habit.name,
      category: habit.category || 'Personal',
      icon: habit.icon || '🎯',
      createdAt: new Date().toISOString(),
      completions: {},
      bestStreak: 0,
      reminder: { enabled: false, time: '09:00' },
    };
    setHabits(prev => [...prev, newHabit]);
  }, []);

  const editHabit = useCallback((id, updates) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
  }, []);

  const deleteHabit = useCallback((id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  }, []);

  const toggleCompletion = useCallback((id, date) => {
    const dateStr = date || new Date().toISOString().split('T')[0];
    setHabits(prev => prev.map(h => {
      if (h.id !== id) return h;
      const completions = { ...h.completions };
      completions[dateStr] = !completions[dateStr];
      if (!completions[dateStr]) delete completions[dateStr];
      const streak = calculateStreak(completions);
      const bestStreak = Math.max(h.bestStreak || 0, streak);
      return { ...h, completions, bestStreak };
    }));
    return true;
  }, []);

  const isCompletedToday = useCallback((habit) => {
    const today = new Date().toISOString().split('T')[0];
    return !!habit.completions[today];
  }, []);

  const getStreak = useCallback((habit) => calculateStreak(habit.completions), []);

  const resetAllHabits = useCallback(() => setHabits([]), []);

  const getWeeklyData = useCallback(() => {
    const data = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const dayName = d.toLocaleDateString('en', { weekday: 'short' });
      const completed = habits.filter(h => h.completions[key]).length;
      data.push({ day: dayName, completed, total: habits.length, date: key });
    }
    return data;
  }, [habits]);

  const totalHabits = habits.length;
  const completedToday = habits.filter(h => isCompletedToday(h)).length;
  const maxStreak = habits.length > 0 ? Math.max(...habits.map(h => getStreak(h))) : 0;
  const bestEverStreak = habits.length > 0 ? Math.max(...habits.map(h => h.bestStreak || 0)) : 0;

  return (
    <HabitContext.Provider value={{
      habits, loading, addHabit, editHabit, deleteHabit, toggleCompletion,
      isCompletedToday, getStreak, resetAllHabits, getWeeklyData,
      totalHabits, completedToday, maxStreak, bestEverStreak,
      CATEGORIES, CATEGORY_ICONS, HABIT_ICONS,
    }}>
      {children}
    </HabitContext.Provider>
  );
}

export const useHabits = () => useContext(HabitContext);
