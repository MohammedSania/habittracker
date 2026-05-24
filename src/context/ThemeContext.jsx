import { createContext, useContext, useState, useEffect } from 'react';
import { getSettings, saveSettings } from '../utils/storage';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(() => getSettings());

  useEffect(() => {
    saveSettings(settings);
    const root = document.documentElement;
    root.setAttribute('data-accent', settings.accentColor);
    if (settings.theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      root.classList.remove('dark');
      document.body.classList.add('light');
    }
  }, [settings]);

  const toggleTheme = () => {
    setSettings(prev => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const setAccentColor = (color) => {
    setSettings(prev => ({ ...prev, accentColor: color }));
  };

  return (
    <ThemeContext.Provider value={{ ...settings, toggleTheme, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
