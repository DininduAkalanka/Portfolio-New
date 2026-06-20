import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Download } from 'lucide-react';
import { Github, Linkedin, Twitter } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import InteractiveConsole from './InteractiveConsole';

function Hero() {
  const { profile } = usePortfolio();
  const marqueeRef = useRef(null);

  const roles = profile.roles && profile.roles.length > 0
    ? profile.roles
    : ['Developer'];

  // Build the marquee text — repeat enough to fill and loop smoothly
  const marqueeText = [...roles, ...roles, ...roles, ...roles].join(' — ');

  const handleScroll = (e, id) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 'calc(var(--navbar-height) + var(--space-2xl))',
        paddingBottom: 'var(--space-4xl)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Orb */}
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        width: '55vw', height: '55vw', maxWidth: '700px', maxHeight: '700px',
        background: 'var(--gradient-orb)', filter: 'blur(100px)',
        pointerEvents: 'none', animation: 'orb-drift 25s ease-in-out infinite',
      }} />

      {/* Section Number Watermark */}
      <div className="section-number" style={{ top: '8%', right: '5%' }}>01</div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Availability + Socials Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: 'var(--space-md)',
            marginBottom: 'var(--space-3xl)',
          }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '5px 14px 5px 10px', borderRadius: 'var(--radius-full)',
            border: '1px solid rgba(5, 150, 105, 0.15)', background: 'rgba(5, 150, 105, 0.04)',
          }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: 'var(--accent-green)',
              boxShadow: '0 0 8px var(--accent-green)',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--accent-green)', letterSpacing: '0.5px' }}>
              Available for work
            </span>
          </div>


          {profile.social && (
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
              {profile.resumeUrl && profile.resumeUrl !== '#' ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <Download size={15} />
                  Download Resume
                </a>
              ) : (
                <span
                  title="Resume coming soon — contact me directly"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                    padding: '12px 22px', borderRadius: '6px', fontSize: 'var(--text-sm)',
                    fontWeight: 600, border: '1.5px solid var(--border-color)',
                    color: 'var(--text-tertiary)', opacity: 0.5, cursor: 'not-allowed',
                    userSelect: 'none',
                  }}
                >
                  <Download size={15} />
                  Resume
                </span>
              )}
              {profile.social.github && (
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer"
                  className="btn btn-icon"
                  aria-label="GitHub">
                  <Github size={15} />
                </a>
              )}
              {profile.social.linkedin && (
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer"
                  className="btn btn-icon"
                  aria-label="LinkedIn">
                  <Linkedin size={15} />
                </a>
              )}
              {profile.social.twitter && (
                <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer"
                  className="btn btn-icon"
                  aria-label="Twitter">
                  <Twitter size={15} />
                </a>
              )}
            </div>
          )}
        </motion.div>


        {/* Main Display Name — Full Width Editorial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ marginBottom: 'var(--space-xl)' }}
        >
          <h1 className="gradient-text" style={{
            fontSize: 'var(--text-display)',
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: '-0.045em',
            margin: 0,
            wordBreak: 'break-word',
          }}>
            {profile.name || 'Dinindu Akalanka'}
          </h1>
        </motion.div>

        {/* Horizontal Role Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            overflow: 'hidden',
            marginBottom: 'var(--space-3xl)',
            borderTop: '1px solid var(--border-color)',
            borderBottom: '1px solid var(--border-color)',
            padding: '18px 0',
            background: 'var(--bg-glass)',
          }}
        >
          <div
            ref={marqueeRef}
            style={{
              display: 'flex',
              whiteSpace: 'nowrap',
              animation: 'marquee-scroll 30s linear infinite',
              width: 'max-content',
            }}
          >
            <span style={{
              fontSize: 'clamp(1rem, 3.5vw, var(--text-xl))',
              fontFamily: 'var(--font-heading)',
              fontWeight: 500,
              color: 'var(--text-tertiary)',
              letterSpacing: '0.02em',
              paddingRight: '2rem',
            }}>
              {marqueeText}
            </span>
            <span style={{
              fontSize: 'clamp(1rem, 3.5vw, var(--text-xl))',
              fontFamily: 'var(--font-heading)',
              fontWeight: 500,
              color: 'var(--text-tertiary)',
              letterSpacing: '0.02em',
              paddingRight: '2rem',
            }}>
              {marqueeText}
            </span>
          </div>
        </motion.div>

        {/* Bio + CTA + Console — Asymmetric Grid */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="hero-grid"
        >
          {/* Left — Bio + CTA */}
          <div>
            <p style={{
              fontSize: 'clamp(1rem, 3vw, var(--text-lg))',
              color: 'var(--text-secondary)',
              maxWidth: '520px',
              marginBottom: 'var(--space-2xl)',
              lineHeight: 1.75,
            }}>
              {profile.shortBio || 'Building at the intersection of design, engineering, and artificial intelligence.'}
            </p>

            {/* CTA Row — Editorial Arrow Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="#projects"
                onClick={(e) => handleScroll(e, '#projects')}
                className="btn btn-primary btn-lg"
              >
                View Projects
                <span className="btn-arrow"><ArrowUpRight size={18} /></span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScroll(e, '#contact')}
                className="btn btn-secondary btn-lg"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right — Floating Console */}
          <div style={{ position: 'relative' }}>
            <InteractiveConsole />
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about" onClick={(e) => handleScroll(e, '#about')} style={{
        position: 'absolute', bottom: '28px', left: '50%', transform: 'translateX(-50%)',
        color: 'var(--text-tertiary)', display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '6px', textDecoration: 'none',
        fontSize: '10px', letterSpacing: '3px', fontFamily: 'var(--font-mono)',
        textTransform: 'uppercase',
      }}>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}>
          <ArrowDown size={14} />
        </motion.div>
      </a>
    </section>
  );
}

export default Hero;
