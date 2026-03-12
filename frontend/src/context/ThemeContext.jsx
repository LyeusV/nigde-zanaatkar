import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await api.get('/settings');
      setSettings(data);
      applyTheme(data.theme || {});
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setLoading(false);
    }
  };

  const applyTheme = (theme) => {
    const root = document.documentElement;
    if (theme.primary_color) root.style.setProperty('--primary-color', theme.primary_color);
    if (theme.secondary_color) root.style.setProperty('--secondary-color', theme.secondary_color);
    if (theme.accent_color) root.style.setProperty('--accent-color', theme.accent_color);
    if (theme.bg_color) root.style.setProperty('--bg-color', theme.bg_color);
    if (theme.text_color) root.style.setProperty('--text-color', theme.text_color);
    if (theme.navbar_bg) root.style.setProperty('--navbar-bg', theme.navbar_bg);
    if (theme.footer_bg) root.style.setProperty('--footer-bg', theme.footer_bg);
  };

  const refreshSettings = async () => {
    await fetchSettings();
  };

  const getSetting = (group, key) => {
    if (!settings || !settings[group]) return '';
    return settings[group][key] || '';
  };

  const siteName = getSetting('general', 'site_name') || 'Niğde Zanaatkarlar Rehberi';
  const siteLogo = getSetting('general', 'site_logo');
  const siteDescription = getSetting('general', 'site_description');

  return (
    <ThemeContext.Provider value={{
      settings,
      loading,
      getSetting,
      siteName,
      siteLogo,
      siteDescription,
      refreshSettings,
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
