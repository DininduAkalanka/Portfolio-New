/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // 1. Initial theme selection: Check localStorage override -> Fallback to System Preference (prefers-color-scheme)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme');
    if (saved && (saved === 'dark' || saved === 'light')) {
      return saved;
    }
    // Auto-detect OS system setting
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'dark'; // High-end default for modern tech portfolios
  });

  // Track if user explicitly clicked the toggle override
  const [hasManualOverride, setHasManualOverride] = useState(() => {
    return !!localStorage.getItem('portfolio_theme');
  });

  // 2. Apply data-theme attribute & save to localStorage when theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (hasManualOverride) {
      localStorage.setItem('portfolio_theme', theme);
    }
  }, [theme, hasManualOverride]);

  // 3. Listen to OS system color-scheme changes dynamically if no manual override is set
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleSystemThemeChange = (e) => {
      // Only auto-switch if user hasn't set a manual preference in localStorage
      if (!localStorage.getItem('portfolio_theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };

    // Modern & legacy listener support
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleSystemThemeChange);
    } else {
      mediaQuery.addListener(handleSystemThemeChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleSystemThemeChange);
      } else {
        mediaQuery.removeListener(handleSystemThemeChange);
      }
    };
  }, []);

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
