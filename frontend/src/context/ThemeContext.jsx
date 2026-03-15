import { createContext, useContext, useEffect, useState } from 'react';
import { siteConfig } from '../utils/config';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState('light');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initialize theme from localStorage or system preference
    const savedTheme = localStorage.getItem('nzr_theme');
    if (savedTheme) {
      setThemeMode(savedTheme);
      applyThemeMode(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = prefersDark ? 'dark' : 'light';
      setThemeMode(initialTheme);
      applyThemeMode(initialTheme);
    }
    setLoading(false);
  }, []);

  const applyThemeMode = (mode) => {
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const toggleTheme = () => {
    const newMode = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(newMode);
    localStorage.setItem('nzr_theme', newMode);
    applyThemeMode(newMode);
  };

  // Helper for components that might still look for settings
  const getSetting = (group, key) => {
    if (!siteConfig[group]) return '';
    return siteConfig[group][key] || '';
  };

  const siteName = siteConfig.general.site_name;
  const siteLogo = siteConfig.general.site_logo;
  const siteDescription = siteConfig.general.site_description;

  return (
    <ThemeContext.Provider value={{
      themeMode,
      toggleTheme,
      loading,
      getSetting,
      siteName,
      siteLogo,
      siteDescription,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}

export default ThemeContext;
