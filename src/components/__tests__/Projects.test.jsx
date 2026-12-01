import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Projects from '../Projects';

// Mock usePortfolio hook
vi.mock('../../context/PortfolioContext', () => ({
  usePortfolio: () => ({
    projects: [
      {
        id: '1',
        title: 'EcoCommerce',
        description: 'Eco commerce description',
        tags: ['React'],
        category: 'Web',
        liveUrl: '',
        githubUrl: ''
      },
      {
        id: '2',
        title: 'FinTrack Pro',
        description: 'FinTrack Pro description',
        tags: ['React Native'],
        category: 'Mobile',
        liveUrl: '',
        githubUrl: ''
      }
    ]
  })
}));

describe('Projects Component', () => {
  const renderProjects = () => {
    return render(<Projects />);
  };

  it('renders the projects header', () => {
    renderProjects();
    expect(screen.getByText('Project Experience')).toBeInTheDocument();
  });

  it('renders filter categories including All', () => {
    renderProjects();
    const allFilter = screen.getByRole('button', { name: 'All' });
    expect(allFilter).toBeInTheDocument();
  });

  it('filters projects when a category is clicked', async () => {
    renderProjects();
    
    // Default mock data has 'EcoCommerce' under 'Web'
    // and 'FinTrack Pro' under 'Mobile'
    
    expect(screen.getByText('EcoCommerce')).toBeInTheDocument();
    expect(screen.getByText('FinTrack Pro')).toBeInTheDocument();
    
    // Click Web filter
    const webFilter = screen.getByRole('button', { name: 'Web' });
    fireEvent.click(webFilter);
    
    // Should still see Web project
    expect(screen.getByText('EcoCommerce')).toBeInTheDocument();
    
    // Should NOT see Mobile project (might take a moment due to Framer Motion exit animation)
    await waitFor(() => {
      expect(screen.queryByText('FinTrack Pro')).not.toBeInTheDocument();
    }, { timeout: 3000 });
  });

  it('keeps project numbers stable when filtering', () => {
    renderProjects();
    fireEvent.click(screen.getByRole('button', { name: 'Mobile' }));
    // FinTrack Pro is the 2nd project overall, so it stays #02 under any filter
    expect(screen.getByText('#02')).toBeInTheDocument();
  });

  it('opens an accessible details dialog and closes it with Escape', async () => {
    renderProjects();
    fireEvent.click(screen.getByRole('button', { name: 'View details for EcoCommerce' }));

    const dialog = screen.getByRole('dialog', { name: 'EcoCommerce' });
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(screen.getByRole('button', { name: 'Close project details' })).toHaveFocus();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
    expect(document.body.style.overflow).toBe('');
  });
});
