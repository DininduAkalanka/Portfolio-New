import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

function Contact() {
  const { profile } = usePortfolio();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') { setStatus('idle'); setErrorMsg(''); }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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
    // Open real mailto link with form data
    const subject = encodeURIComponent(formData.subject || `Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    const mailtoUrl = `mailto:${profile.email || 'dininduakalanka@gmail.com'}?subject=${subject}&body=${body}`;
    window.open(mailtoUrl, '_blank');
    setStatus('sent');
    setErrorMsg('');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };


  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      {/* Section Number */}
      <div className="section-number" style={{ top: '5%', right: '3%' }}>08</div>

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
                Let's build<br />
                something<br />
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
                  href={`mailto:${profile.email || 'dininduakalanka@gmail.com'}`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '12px',
                    color: 'var(--text-secondary)', textDecoration: 'none',
                    fontSize: '15px', transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                >
                  <Mail size={16} style={{ color: 'var(--accent-primary-light)' }} />
                  {profile.email || 'dininduakalanka@gmail.com'}
                  <ArrowUpRight size={12} style={{ opacity: 0.5 }} />
                </a>

                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '12px',
                  color: 'var(--text-secondary)', fontSize: '15px',
                }}>
                  <MapPin size={16} style={{ color: 'var(--accent-secondary)' }} />
                  {profile.location || 'Sri Lanka'}
                </div>
              </div>
            </div>

            {/* Right — Form with underline inputs */}
            <div>
              <form onSubmit={handleSubmit}>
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
                  }}
                >
                  {status === 'sent' ? '✓ Email Client Opened!' : (<>Send Message <Send size={16} /></>)}
                </button>

                {status === 'error' && errorMsg && (
                  <p style={{ fontSize: '13px', color: 'var(--accent-red)', marginTop: '12px', textAlign: 'center' }}>
                    {errorMsg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
