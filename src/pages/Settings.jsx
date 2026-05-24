import { Moon, Sun, Palette, Trash2, AlertTriangle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useHabits } from '../context/HabitContext';
import PageTransition from '../components/PageTransition';

export default function Settings() {
  const { theme, toggleTheme, accentColor, setAccentColor } = useTheme();
  const { resetAllHabits } = useHabits();

  const colors = [
    { id: 'purple', name: 'Purple', class: 'bg-purple-500' },
    { id: 'blue', name: 'Blue', class: 'bg-blue-500' },
    { id: 'indigo', name: 'Indigo', class: 'bg-indigo-500' },
    { id: 'rose', name: 'Rose', class: 'bg-rose-500' },
    { id: 'emerald', name: 'Emerald', class: 'bg-emerald-500' },
  ];

  const handleReset = () => {
    if (window.confirm('Are you sure you want to delete ALL habits? This cannot be undone.')) {
      resetAllHabits();
    }
  };

  return (
    <PageTransition>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h2 className="text-2xl font-bold mb-1">Settings</h2>
          <p className="text-sm opacity-50">Customize your HabitFlow experience</p>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-3xl p-6">
            <h3 className="flex items-center gap-2 font-semibold mb-6">
              <Moon size={18} className="text-accent-400" />
              Appearance
            </h3>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium">Theme Mode</p>
                <p className="text-xs opacity-50">Toggle dark or light mode</p>
              </div>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                {theme === 'dark' ? <><Sun size={16} /> Light</> : <><Moon size={16} /> Dark</>}
              </button>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="flex items-center gap-2 font-semibold mb-6">
              <Palette size={18} className="text-accent-400" />
              Accent Color
            </h3>
            
            <div className="flex items-center gap-4">
              {colors.map(c => (
                <button
                  key={c.id}
                  onClick={() => setAccentColor(c.id)}
                  className={`w-10 h-10 rounded-full transition-transform ${c.class} ${accentColor === c.id ? 'scale-110 ring-4 ring-white/20' : 'hover:scale-105'}`}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-6 border border-red-500/20">
            <h3 className="flex items-center gap-2 font-semibold mb-6 text-red-400">
              <AlertTriangle size={18} />
              Danger Zone
            </h3>
            
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-medium text-red-400">Reset All Data</p>
                <p className="text-xs opacity-50">Delete all your habits and history</p>
              </div>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-colors"
              >
                <Trash2 size={16} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
