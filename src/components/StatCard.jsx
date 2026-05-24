import { motion } from 'framer-motion';

export default function StatCard({ icon: Icon, label, value, color = 'from-purple-500 to-blue-500', index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="glass rounded-3xl p-5 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${color} opacity-10 rounded-full -translate-y-8 translate-x-8 group-hover:opacity-20 transition-opacity`} />
      <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mb-3 shadow-lg`}>
        <Icon size={20} className="text-white" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs opacity-50 mt-1">{label}</p>
    </motion.div>
  );
}
