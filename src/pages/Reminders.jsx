import { useState } from 'react';
import { Bell, Clock, Save } from 'lucide-react';
import PageTransition from '../components/PageTransition';

export default function Reminders() {
  const [reminders, setReminders] = useState({
    morning: { enabled: true, time: '08:00' },
    evening: { enabled: false, time: '20:00' }
  });

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const toggleReminder = (type) => {
    setReminders(prev => ({
      ...prev,
      [type]: { ...prev[type], enabled: !prev[type].enabled }
    }));
  };

  const updateTime = (type, time) => {
    setReminders(prev => ({
      ...prev,
      [type]: { ...prev[type], time }
    }));
  };

  return (
    <PageTransition>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h2 className="text-2xl font-bold mb-1">Reminders</h2>
          <p className="text-sm opacity-50">Set up push notifications to stay on track (Demo)</p>
        </div>

        <div className="glass rounded-3xl p-6">
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-white/10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
              <Bell className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Daily Notifications</h3>
              <p className="text-sm opacity-60">We'll remind you to check off your habits.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 transition-all hover:bg-white/10">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${reminders.morning.enabled ? 'bg-accent-500/20 text-accent-400' : 'bg-black/20 text-white/40'}`}>
                  ☀️
                </div>
                <div>
                  <p className="font-medium">Morning Routine</p>
                  <p className="text-xs opacity-50">Start your day right</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    type="time"
                    value={reminders.morning.time}
                    onChange={(e) => updateTime('morning', e.target.value)}
                    disabled={!reminders.morning.enabled}
                    className="bg-black/20 text-sm py-2 pl-9 pr-3 rounded-xl outline-none focus:ring-2 focus:ring-accent-500/40 disabled:opacity-50"
                  />
                </div>
                <button
                  onClick={() => toggleReminder('morning')}
                  className={`w-12 h-6 rounded-full relative transition-colors ${reminders.morning.enabled ? 'bg-accent-500' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${reminders.morning.enabled ? 'translate-x-6' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 transition-all hover:bg-white/10">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${reminders.evening.enabled ? 'bg-accent-500/20 text-accent-400' : 'bg-black/20 text-white/40'}`}>
                  🌙
                </div>
                <div>
                  <p className="font-medium">Evening Review</p>
                  <p className="text-xs opacity-50">Reflect on your progress</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    type="time"
                    value={reminders.evening.time}
                    onChange={(e) => updateTime('evening', e.target.value)}
                    disabled={!reminders.evening.enabled}
                    className="bg-black/20 text-sm py-2 pl-9 pr-3 rounded-xl outline-none focus:ring-2 focus:ring-accent-500/40 disabled:opacity-50"
                  />
                </div>
                <button
                  onClick={() => toggleReminder('evening')}
                  className={`w-12 h-6 rounded-full relative transition-colors ${reminders.evening.enabled ? 'bg-accent-500' : 'bg-white/10'}`}
                >
                  <div className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${reminders.evening.enabled ? 'translate-x-6' : ''}`} />
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleSave}
            className="mt-8 flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-accent-500 to-accent-600 text-white font-medium shadow-lg shadow-accent-500/20 hover:shadow-accent-500/40 transition-all"
          >
            {saved ? <span className="text-emerald-300 flex items-center gap-2">✓ Saved</span> : <><Save size={18} /> Save Preferences</>}
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
