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
    });
  });
});
