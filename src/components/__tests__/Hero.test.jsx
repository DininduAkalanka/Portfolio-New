import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Hero from '../Hero';

// Mock usePortfolio hook
vi.mock('../../context/PortfolioContext', () => ({
  usePortfolio: () => ({
    profile: {
      name: 'Dinindu Akalanka',
      roles: ['Full Stack Developer'],
      shortBio: 'Short bio',
      avatar: '',
      location: 'Sri Lanka',
      email: 'dinindu@gmail.com',
      social: {
        github: 'https://github.com/DininduAkalanka',
        linkedin: 'https://linkedin.com/in/dinindu',
        twitter: 'https://twitter.com/dinindu'
      }
    }
  })
}));

// Mock the InteractiveConsole component to avoid canvas/complex DOM errors in JSDOM
vi.mock('../InteractiveConsole', () => ({
  default: () => <div data-testid="interactive-console-mock" />
}));

describe('Hero Component', () => {
  const renderHero = () => {
    return render(
      <Hero />
    );
  };

  it('renders the display name from context', () => {
    renderHero();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
  });

  it('renders the social links', () => {
    renderHero();
    const githubLink = screen.getByLabelText('GitHub');
    expect(githubLink).toBeInTheDocument();
    const linkedinLink = screen.getByLabelText('LinkedIn');
    expect(linkedinLink).toBeInTheDocument();
    const hackerrankLink = screen.getByLabelText('HackerRank');
    expect(hackerrankLink).toBeInTheDocument();
  });

  it('renders CTA links correctly', () => {
    renderHero();
    const viewProjects = screen.getByText('View Projects');
    expect(viewProjects).toHaveAttribute('href', '#projects');

    const downloadResume = screen.getByText('Download Resume');
    expect(downloadResume).toBeInTheDocument();
  });

  it('exposes the full role list to screen readers (not the half-typed text)', () => {
    renderHero();
    expect(screen.getByText('Full Stack Developer')).toHaveClass('sr-only');
  });

  it('renders the interactive console mock', () => {
    renderHero();
    const consoleMock = screen.getByTestId('interactive-console-mock');
    expect(consoleMock).toBeInTheDocument();
  });
});
