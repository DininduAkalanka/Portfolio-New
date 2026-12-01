/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const THEME_KEY = 'portfolio_theme';
const DEFAULT_THEME = 'dark';
const THEME_COLORS = { dark: '#0b1120', light: '#f8fafc' };

// localStorage can throw (Safari private mode, blocked cookies, quota).
// The theme is a nice-to-have, so storage failures must never crash the app.
const themeStorage = {
  get() {
    try { return localStorage.getItem(THEME_KEY); } catch { return null; }
  },
  set(value) {
    try { localStorage.setItem(THEME_KEY, value); } catch { /* ignore */ }
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // Dark by default for every new visitor (device setting is not followed);
  // a visitor's own choice from the toggle is remembered.
  const [theme, setTheme] = useState(() => {
    const saved = themeStorage.get();
    return saved === 'dark' || saved === 'light' ? saved : DEFAULT_THEME;
  });

  // Only a visitor's explicit toggle is saved, so the default stays dark for everyone else
  const [hasManualOverride, setHasManualOverride] = useState(() => {
    const saved = themeStorage.get();
    return saved === 'dark' || saved === 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // Keep the mobile browser bar in step with the page
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
    if (hasManualOverride) {
      themeStorage.set(theme);
    }
  }, [theme, hasManualOverride]);

  const toggleTheme = () => {
    setHasManualOverride(true);
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, hasManualOverride }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
