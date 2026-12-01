import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Navbar from '../Navbar';
import { PortfolioProvider } from '../../context/PortfolioContext';
import { ThemeProvider } from '../../context/ThemeContext';

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn();

describe('Navbar Component', () => {
  let observerCallback;

  beforeEach(() => {
    vi.clearAllMocks();

    // Mock IntersectionObserver
    class MockIntersectionObserver {
      constructor(callback) {
        observerCallback = callback;
      }
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  const renderNavbar = () => {
    return render(
      <PortfolioProvider>
        <ThemeProvider>
          <Navbar />
        </ThemeProvider>
      </PortfolioProvider>
    );
  };

  it('renders logo and navigation links', () => {
    renderNavbar();
    expect(screen.getAllByText('Home')[0]).toBeInTheDocument();
    expect(screen.getAllByText('About')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Skills')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Projects')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Experience')[0]).toBeInTheDocument();
    expect(screen.getAllByText('Contact')[0]).toBeInTheDocument();
  });

  it('handles clicking a link with smooth scroll behavior', () => {
    renderNavbar();

    const mockElement = document.createElement('div');
    const originalQuerySelector = document.querySelector;
    document.querySelector = vi.fn().mockImplementation((selector) => {
      if (selector === '#about') return mockElement;
      return originalQuerySelector.call(document, selector);
    });

    const aboutLink = screen.getAllByText('About')[0];
    fireEvent.click(aboutLink);

    expect(document.querySelector).toHaveBeenCalledWith('#about');
    expect(mockElement.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });

    // Restore original querySelector
    document.querySelector = originalQuerySelector;
  });

  it('updates the active class when IntersectionObserver detects a section entry', () => {
    renderNavbar();

    // Initially 'Home' is active as set by default state
    const homeLink = screen.getAllByText('Home')[0].closest('a');
    expect(homeLink).toHaveClass('navbar__link--active');

    // Simulate intersecting 'about' section inside act()
    act(() => {
      observerCallback([
        {
          isIntersecting: true,
          target: { id: 'about' }
        }
      ]);
    });

    const aboutLink = screen.getAllByText('About')[0].closest('a');
    expect(aboutLink).toHaveClass('navbar__link--active');
    expect(homeLink).not.toHaveClass('navbar__link--active');
  });

  it('mobile menu keeps Tab focus inside the drawer and returns focus to the menu button on Escape', () => {
    renderNavbar();
    const menuButton = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(menuButton);

    const drawer = screen.getByRole('dialog', { name: 'Site menu' });
    const focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    expect(document.activeElement).toBe(first); // close button

    // Tab from the last item wraps to the first; Shift+Tab from the first wraps to the last
    last.focus();
    fireEvent.keyDown(document, { key: 'Tab' });
    expect(document.activeElement).toBe(first);
    fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(last);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.activeElement).toBe(menuButton);
  });
});
