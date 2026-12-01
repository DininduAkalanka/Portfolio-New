import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, ArrowUpRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';

// ─────────────────────────────────────────────────────────────────
// Contact form submission via Web3Forms (free, no backend required).
// The access key is loaded from the VITE_WEB3FORMS_KEY environment
// variable. Set it in .env locally or in Vercel Environment Variables
// for production. See .env.example for documentation.
// ─────────────────────────────────────────────────────────────────

function Contact() {
  const { profile } = usePortfolio();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');
  const [botcheck, setBotcheck] = useState(false); // honeypot: real users never see this field

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') { setStatus('idle'); setErrorMsg(''); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot filled in => almost certainly a bot. Pretend success, send nothing.
    if (botcheck) {
      setStatus('sent');
      return;
    }

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in all required fields.');
      return;
    }
    if (!isValidEmail(formData.email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address (e.g. you@example.com).');
      return;
    }

    // Runtime guard: ensure the environment variable is configured
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!accessKey || accessKey === '' || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus('error');
      setErrorMsg('Contact form is not configured yet. Please email me directly at ' + (profile.email || 'akalankada2018@gmail.com'));
      console.error('[Contact] VITE_WEB3FORMS_KEY environment variable is not set. See .env.example.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim() || `Portfolio message from ${formData.name.trim()}`,
          message: formData.message.trim(),
          from_name: 'Portfolio Contact Form',
          replyto: formData.email.trim(),
          botcheck: false,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Failed to send message. Please email me directly at ' + (profile.email || 'akalankada2018@gmail.com'));
      console.error('[Contact] Submission error:', err);
    }
  };


  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      {/* Section Number */}


      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Asymmetric Grid — 55% / 45% */}
          <div className="contact-grid">
            {/* Left — Display Heading + Info */}
            <div>
              <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-lg)' }}>Contact</span>

              <h2 style={{
                fontSize: 'var(--text-5xl)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                marginBottom: 'var(--space-2xl)',
              }}>
                Let's build{' '}<br />
                something{' '}<br />
                <span className="gradient-text">great.</span>
              </h2>

              <p style={{
                fontSize: 'var(--text-base)',
                color: 'var(--text-secondary)',
                lineHeight: 1.75,
                marginBottom: 'var(--space-3xl)',
                maxWidth: '400px',
              }}>
                Have a project in mind or want to discuss opportunities? I'd love to hear from you.
              </p>

              {/* Contact Info — Simple inline */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <a
                  href={`mailto:${profile.email || 'akalankada2018@gmail.com'}`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '12px',
                    color: 'var(--text-secondary)', textDecoration: 'none',
                    fontSize: '15px', transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <Mail size={16} style={{ color: 'var(--accent-primary-light)' }} />
                  {profile.email || 'akalankada2018@gmail.com'}
                  <ArrowUpRight size={12} style={{ opacity: 0.5 }} />
                </a>

                {profile.phone && (
                  <a
                    href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                    aria-label={`Call ${profile.phone}`}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '12px',
                      color: 'var(--text-secondary)', textDecoration: 'none',
                      fontSize: '15px', transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    <Phone size={16} style={{ color: 'var(--accent-primary-light)' }} aria-hidden="true" />
                    {profile.phone}
                  </a>
                )}

                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '12px',
                  color: 'var(--text-secondary)', fontSize: '15px',
                }}>
                  <MapPin size={16} style={{ color: 'var(--accent-secondary)' }} aria-hidden="true" />
                  {profile.location || 'Sri Lanka'}
                </div>

                <div className="contact-social">
                  {profile.social?.linkedin && (
                    <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      <Linkedin size={14} aria-hidden="true" /> LinkedIn
                    </a>
                  )}
                  {profile.social?.github && (
                    <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                      <Github size={14} aria-hidden="true" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right — Form with underline inputs */}
            <div>
              <form onSubmit={handleSubmit}>
                {/* Honeypot (Web3Forms 'botcheck'): hidden from people and assistive tech */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                />
                <div className="contact-form-row">
                  <div>
                    <label htmlFor="name" style={{
                      fontSize: '11px', fontFamily: 'var(--font-mono)',
                      color: 'var(--text-tertiary)', textTransform: 'uppercase',
                      letterSpacing: '2px', display: 'block', marginBottom: '4px',
                    }}>
                      Name
                    </label>
                    <input
                      id="name" name="name" type="text" value={formData.name}
                      onChange={handleChange} className="form-input-underline"
                      placeholder="Your name" required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" style={{
                      fontSize: '11px', fontFamily: 'var(--font-mono)',
                      color: 'var(--text-tertiary)', textTransform: 'uppercase',
                      letterSpacing: '2px', display: 'block', marginBottom: '4px',
                    }}>
                      Email
                    </label>
                    <input
                      id="email" name="email" type="email" value={formData.email}
                      onChange={handleChange} className="form-input-underline"
                      placeholder="you@email.com" required
                    />
                  </div>
                </div>

                <div style={{ marginBottom: 'var(--space-xl)' }}>
                  <label htmlFor="subject" style={{
                    fontSize: '11px', fontFamily: 'var(--font-mono)',
                    color: 'var(--text-tertiary)', textTransform: 'uppercase',
                    letterSpacing: '2px', display: 'block', marginBottom: '4px',
                  }}>
                    Subject
                  </label>
                  <input
                    id="subject" name="subject" type="text" value={formData.subject}
                    onChange={handleChange} className="form-input-underline"
                    placeholder="Project inquiry"
                  />
                </div>

                <div style={{ marginBottom: 'var(--space-2xl)' }}>
                  <label htmlFor="message" style={{
                    fontSize: '11px', fontFamily: 'var(--font-mono)',
                    color: 'var(--text-tertiary)', textTransform: 'uppercase',
                    letterSpacing: '2px', display: 'block', marginBottom: '4px',
                  }}>
                    Message
                  </label>
                  <textarea
                    id="message" name="message" value={formData.message}
                    onChange={handleChange} className="form-textarea-underline"
                    placeholder="Tell me about your project..." rows={4} required
                  />
                </div>

                <button
                  type="submit" className="btn btn-primary"
                  disabled={status === 'sending'}
                  style={{
                    width: '100%', padding: '14px',
                    justifyContent: 'center', fontSize: 'var(--text-base)',
                    opacity: status === 'sending' ? 0.7 : 1,
                    transition: 'opacity 0.2s ease',
                  }}
                >
                  {status === 'sending' && <>Sending… <Loader2 size={16} className="spin" aria-hidden="true" /></>}
                  {status === 'sent' && <><CheckCircle size={16} /> Message Sent!</>}
                  {(status === 'idle' || status === 'error') && <>Send Message <Send size={16} /></>}
                </button>

                <div role="status" aria-live="polite">
                {status === 'sent' && (
                  <p style={{ fontSize: '13px', color: 'var(--accent-green)', marginTop: '12px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    <CheckCircle size={14} /> Your message is on its way — I'll reply shortly!
                  </p>
                )}

                {status === 'error' && errorMsg && (
                  <p style={{ fontSize: '13px', color: 'var(--accent-red)', marginTop: '12px', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    <AlertCircle size={14} /> {errorMsg}
                  </p>
                )}
                </div>

              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
