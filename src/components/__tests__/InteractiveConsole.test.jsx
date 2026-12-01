import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import InteractiveConsole from '../InteractiveConsole';

vi.mock('../../context/PortfolioContext', () => ({
  usePortfolio: () => ({
    profile: { name: 'Jane Doe', roles: ['Engineer'], location: 'Colombo' },
    skills: [{ id: '1', name: 'React', category: 'Frontend' }],
    projects: [{ id: '1', title: 'Alpha — Long subtitle', shortName: 'Alpha', tags: ['React'] }],
  }),
}));

const ghosts = (container) => container.querySelectorAll('.console__ghost').length;

describe('InteractiveConsole typing editor', () => {
  it('gives screen readers the complete text immediately', () => {
    render(<InteractiveConsole />);
    expect(screen.getByText(/"name": "Jane Doe"/)).toHaveClass('sr-only');
  });

  it('reserves the space of untyped text, and clicking the editor finishes typing', () => {
    const { container } = render(<InteractiveConsole />);
    expect(ghosts(container)).toBeGreaterThan(0); // not typed yet (observer never fires in jsdom)
    fireEvent.click(screen.getByRole('tabpanel'));
    expect(ghosts(container)).toBe(0);
  });

  it('uses the short project name and shows already-typed tabs instantly', () => {
    const { container } = render(<InteractiveConsole />);
    fireEvent.click(screen.getByRole('tab', { name: /projects\.ts/ }));
    fireEvent.click(screen.getByRole('tabpanel'));
    expect(screen.getByText(/name: "Alpha"/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: /profile\.json/ }));
    fireEvent.click(screen.getByRole('tab', { name: /projects\.ts/ }));
    expect(ghosts(container)).toBe(0); // revisit: no re-typing
  });
});
