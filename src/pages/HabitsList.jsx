import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import HabitCard from '../components/HabitCard';
import HabitModal from '../components/HabitModal';
import EmptyState from '../components/EmptyState';
import PageTransition from '../components/PageTransition';

export default function HabitsList() {
  const { habits } = useHabits();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  const openNewModal = () => {
    setEditingHabit(null);
    setIsModalOpen(true);
  };

  const openEditModal = (habit) => {
    setEditingHabit(habit);
    setIsModalOpen(true);
  };

  return (
    <PageTransition>
      <div className="space-y-6 relative min-h-full">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-1">My Habits</h2>
            <p className="text-sm opacity-50">Manage and track your daily goals</p>
          </div>
          <button
            onClick={openNewModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-accent-500 to-accent-600 text-white font-medium shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 transition-all hover:scale-105 active:scale-95"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">New Habit</span>
          </button>
        </div>

        {habits.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {habits.map((habit, i) => (
                <HabitCard key={habit.id} habit={habit} onEdit={() => openEditModal(habit)} index={i} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-20">
            <EmptyState
              title="No habits yet"
              description="Click the 'New Habit' button to create your first goal."
              icon="🎯"
            />
          </div>
        )}

        <HabitModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          editingHabit={editingHabit}
        />
      </div>
    </PageTransition>
  );
}
