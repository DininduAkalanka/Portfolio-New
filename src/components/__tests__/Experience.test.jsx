import { render, screen, within } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Experience from '../Experience';

vi.mock('../../context/PortfolioContext', () => ({
  usePortfolio: () => ({
    experience: [
      {
        id: '1', type: 'education', role: 'BSc Computer Science', company: 'University',
        startDate: '2023', endDate: '2027 (Expected)',
        highlights: ['Core Foundations: Algorithms and data structures.'],
      },
      {
        id: '2', type: 'work', role: 'Frontend Engineer', company: 'Company',
        startDate: '2025-03', endDate: 'Present',
        highlights: ['Built reusable components.'], skills: ['React.js'],
      },
    ],
  }),
}));

describe('Experience', () => {
  it('lists entries in data order with education first', () => {
    render(<Experience />);
    const items = screen.getAllByRole('listitem').filter((li) => li.classList.contains('xp-item'));
    expect(within(items[0]).getByRole('heading', { level: 3 })).toHaveTextContent('BSc Computer Science');
    expect(within(items[1]).getByRole('heading', { level: 3 })).toHaveTextContent('Frontend Engineer');
  });

  it('shows year-only date ranges (months are never displayed)', () => {
    render(<Experience />);
    expect(screen.getByText('2023')).toBeInTheDocument();
    expect(screen.getByText('2027 (Expected)')).toBeInTheDocument();
    expect(screen.getByText('2025')).toBeInTheDocument(); // '2025-03' renders as the year
    expect(screen.queryByText(/Jan|Mar/)).not.toBeInTheDocument();
    expect(screen.queryByText('In progress')).not.toBeInTheDocument();
    expect(screen.queryByText('Current')).not.toBeInTheDocument();
  });

  it('renders labelled highlights as titled facts', () => {
    render(<Experience />);
    expect(screen.getByText('Core Foundations')).toHaveClass('xp-fact__label');
    expect(screen.getByText('Built reusable components.')).toBeInTheDocument();
  });
});
