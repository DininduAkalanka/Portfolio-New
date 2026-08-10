import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import Contact from '../Contact';
import { PortfolioProvider } from '../../context/PortfolioContext';

describe('Contact Component', () => {
  const renderContact = () => {
    return render(
      <PortfolioProvider>
        <Contact />
      </PortfolioProvider>
    );
  };

  it('renders the contact form and heading', () => {
    renderContact();
    expect(screen.getByText(/Let's build/i)).toBeInTheDocument();
    
    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('you@email.com')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Project inquiry')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Tell me about your project...')).toBeInTheDocument();
  });

  it('updates form fields on change', () => {
    renderContact();
    const nameInput = screen.getByPlaceholderText('Your name');
    
    fireEvent.change(nameInput, { target: { value: 'John Doe' } });
    expect(nameInput.value).toBe('John Doe');
  });

  it('shows error if required fields are missing on submit', () => {
    renderContact();
    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    const form = submitBtn.closest('form');
    
    // Bypass HTML5 validation by firing submit directly
    fireEvent.submit(form);
    
    expect(screen.getByText('Please fill in all required fields.')).toBeInTheDocument();
  });

  it('submits form successfully when required fields are valid', async () => {
    // Mock the environment variable so the runtime guard passes
    const originalEnv = import.meta.env.VITE_WEB3FORMS_KEY;
    import.meta.env.VITE_WEB3FORMS_KEY = 'test-access-key-for-ci';

    global.fetch = vi.fn().mockResolvedValue({
      json: async () => ({ success: true })
    });

    renderContact();
    
    // Fill required fields
    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByPlaceholderText('you@email.com'), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tell me about your project...'), { target: { value: 'Test message.' } });
    
    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    const form = submitBtn.closest('form');
    fireEvent.submit(form);
    
    await waitFor(() => {
      expect(screen.getByText(/Message Sent!/i)).toBeInTheDocument();
    });

    // Verify fetch was called with the env variable key, not a hardcoded one
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('test-access-key-for-ci'),
      })
    );

    // Restore
    import.meta.env.VITE_WEB3FORMS_KEY = originalEnv;
  });
});
