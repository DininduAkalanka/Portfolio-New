import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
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

  it('shows the phone number as a tap-to-call link', () => {
    renderContact();
    const call = screen.getByRole('link', { name: 'Call +94 71 533 6122' });
    expect(call).toHaveAttribute('href', 'tel:+94715336122');
    expect(call).toHaveTextContent('+94 71 533 6122');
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

    globalThis.fetch = vi.fn().mockResolvedValue({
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
    expect(globalThis.fetch).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('test-access-key-for-ci'),
      })
    );

    // Restore
    import.meta.env.VITE_WEB3FORMS_KEY = originalEnv;
  });

  // Failure paths: the visitor sees a clear error with a fallback email and keeps their text.
  const fillValid = () => {
    fireEvent.change(screen.getByPlaceholderText('Your name'), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByPlaceholderText('you@email.com'), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tell me about your project...'), { target: { value: 'Keep this text.' } });
  };

  it.each([
    ['the service rejects the message', () => vi.fn().mockResolvedValue({ json: async () => ({ success: false, message: 'Invalid access key' }) })],
    ['the network is down', () => vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))],
  ])('shows an error and keeps the message when %s', async (_, makeFetch) => {
    const originalEnv = import.meta.env.VITE_WEB3FORMS_KEY;
    import.meta.env.VITE_WEB3FORMS_KEY = 'test-access-key-for-ci';
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    globalThis.fetch = makeFetch();

    renderContact();
    fillValid();
    fireEvent.submit(screen.getByRole('button', { name: /Send Message/i }).closest('form'));

    await waitFor(() => {
      expect(screen.getByText(/Failed to send message/i)).toBeInTheDocument();
    });
    expect(screen.getByPlaceholderText('Tell me about your project...').value).toBe('Keep this text.');

    errorSpy.mockRestore();
    import.meta.env.VITE_WEB3FORMS_KEY = originalEnv;
  });

  it('never sends when the hidden honeypot field is ticked (spam bots)', () => {
    const originalEnv = import.meta.env.VITE_WEB3FORMS_KEY;
    import.meta.env.VITE_WEB3FORMS_KEY = 'test-access-key-for-ci';
    globalThis.fetch = vi.fn();

    const { container } = renderContact();
    fillValid();
    fireEvent.click(container.querySelector('input[name="botcheck"]'));
    fireEvent.submit(screen.getByRole('button', { name: /Send Message/i }).closest('form'));

    expect(globalThis.fetch).not.toHaveBeenCalled();
    import.meta.env.VITE_WEB3FORMS_KEY = originalEnv;
  });
});
