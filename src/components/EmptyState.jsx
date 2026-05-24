import { motion } from 'framer-motion';

export default function EmptyState({ title, description, icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-16 px-6 text-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="text-6xl mb-5"
      >
        {icon || '🌱'}
      </motion.div>
      <h3 className="text-lg font-semibold mb-2 opacity-80">{title || 'Nothing here yet'}</h3>
      <p className="text-sm opacity-40 max-w-xs">{description || 'Start by adding your first habit to begin tracking your progress.'}</p>
    </motion.div>
  );
}
