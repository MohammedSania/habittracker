import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ListChecks, CalendarDays, BarChart3,
  Bell, Settings, X, Flame
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/habits', label: 'My Habits', icon: ListChecks },
  { path: '/calendar', label: 'Calendar', icon: CalendarDays },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/reminders', label: 'Reminders', icon: Bell },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`fixed top-0 left-0 h-full z-50 w-72 glass-strong rounded-r-3xl flex flex-col py-8 px-5 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <button onClick={onClose} className="absolute top-5 right-5 lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors">
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 px-3 mb-10">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
            <Flame className="text-white" size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              HabitFlow
            </h1>
            <p className="text-xs opacity-50">Build better habits</p>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-1.5">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <NavLink
                key={path}
                to={path}
                onClick={onClose}
                className={`flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-accent-500/20 to-accent-600/10 text-accent-400 shadow-lg shadow-accent-500/10'
                    : 'hover:bg-white/5 opacity-60 hover:opacity-100'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-accent-400' : 'group-hover:text-accent-300'} />
                {label}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-400"
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto px-3 pt-6 border-t border-white/10">
          <div className="glass rounded-2xl p-4 text-center">
            <p className="text-xs opacity-60">Demo Version</p>
            <p className="text-xs opacity-40 mt-1">Data stored locally</p>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
