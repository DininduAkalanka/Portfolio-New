import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ThemeProvider, useTheme } from '../ThemeContext';

// A simple test component that consumes the theme context
const TestComponent = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
};

const renderTheme = () =>
  render(
    <ThemeProvider>
      <TestComponent />
    </ThemeProvider>
  );

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('uses the dark theme by default for a new visitor', () => {
    renderTheme();
    expect(screen.getByTestId('theme-value').textContent).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    // the default is not saved, only a visitor's own choice is
    expect(localStorage.getItem('portfolio_theme')).toBeNull();
  });

  it('stays dark even when the device prefers a light theme', () => {
    vi.stubGlobal('matchMedia', (query) => ({
      matches: query.includes('light'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    renderTheme();
    expect(screen.getByTestId('theme-value').textContent).toBe('dark');
  });

  it('toggles from dark to light and remembers the choice', () => {
    renderTheme();
    act(() => {
      screen.getByText('Toggle Theme').click();
    });
    expect(screen.getByTestId('theme-value').textContent).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(localStorage.getItem('portfolio_theme')).toBe('light');
  });

  it('restores a saved light choice on the next visit', () => {
    localStorage.setItem('portfolio_theme', 'light');
    renderTheme();
    expect(screen.getByTestId('theme-value').textContent).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('ignores an invalid saved value and falls back to dark', () => {
    localStorage.setItem('portfolio_theme', 'purple');
    renderTheme();
    expect(screen.getByTestId('theme-value').textContent).toBe('dark');
  });
});
