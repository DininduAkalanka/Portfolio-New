import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Certifications from '../Certifications';

vi.mock('../../context/PortfolioContext', () => ({
  usePortfolio: () => ({
    profile: { certificationsUrl: 'https://example.com/certs' },
    certifications: Array.from({ length: 6 }, (_, i) => ({
      id: String(i + 1),
      title: `Certificate ${i + 1}`,
      issuer: 'Issuer',
      date: '2026',
      image: '',
      credentialUrl: `https://example.com/${i + 1}`,
    })),
  }),
}));

describe('Certifications carousel', () => {
  it('renders every certificate with a verify link', () => {
    render(<Certifications />);
    expect(screen.getAllByText('Certificate 1').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /^Verify Credential: Certificate 6/i }).length).toBeGreaterThan(0);
  });

  it('exposes a play/pause control whose label reflects the state (WCAG 2.2.2)', () => {
    render(<Certifications />);
    const toggle = screen.getByRole('button', { name: 'Pause automatic slide show' });
    fireEvent.click(toggle);
    expect(screen.getByRole('button', { name: 'Start automatic slide show' })).toBeInTheDocument();
  });

  it('shows the original card layout: issuer and date on one line, Verify Credential link', () => {
    const { container } = render(<Certifications />);
    const meta = container.querySelector('.cert-card__meta');
    expect(meta).toHaveTextContent('Issuer');
    expect(meta).toHaveTextContent('2026');
    expect(screen.getAllByText('Verify Credential').length).toBeGreaterThan(0);
  });
});
