import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Download } from 'lucide-react';
import { Github, Linkedin, HackerRank } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import InteractiveConsole from './InteractiveConsole';
import HeroCanvas from './HeroCanvas';

// Custom typewriter hook for smooth text generation effect
function useTypewriter(words, typingSpeed = 70, deletingSpeed = 35, pauseDuration = 2200) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor timer
  useEffect(() => {
    const timer = setInterval(() => setBlink((prev) => !prev), 530);
    return () => clearInterval(timer);
  }, []);

  // Character typing & deleting state machine
  useEffect(() => {
    if (!words || words.length === 0) return;

    const currentWord = words[index % words.length];

    if (isDeleting) {
      if (subIndex === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
        return;
      }
      const timer = setTimeout(() => {
        setSubIndex((prev) => prev - 1);
      }, deletingSpeed);
      return () => clearTimeout(timer);
    } else {
      if (subIndex === currentWord.length) {
        const timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
        return () => clearTimeout(timer);
      }
      const timer = setTimeout(() => {
        setSubIndex((prev) => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timer);
    }
  }, [subIndex, index, isDeleting, words, typingSpeed, deletingSpeed, pauseDuration]);

  const text = words && words.length > 0 ? words[index % words.length].substring(0, subIndex) : '';
  return { text, cursorVisible: blink };
}

function Hero() {
  const { profile } = usePortfolio();
  const marqueeRef = useRef(null);

  // Dynamic roles list specializing in Full Stack, AI/LLM, and Automation Systems
  const roles = profile.roles && profile.roles.length > 0
    ? profile.roles
    : [
        "Full Stack Developer",
        "AI & LLM Systems Engineer",
        "Automation Systems Developer",
        "AI/ML Engineer"
      ];

  // Typewriter effect for role subtitle
  const { text: typedRole, cursorVisible } = useTypewriter(roles);

  // Marquee text — looping roles ribbon
  const marqueeText = [...roles, ...roles, ...roles].join(' — ');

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
        paddingBottom: 'var(--space-2xl)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Interactive Mouse-Motion Neural Network Canvas */}
      <HeroCanvas />

      {/* Ambient orb */}
      <div style={{
        position: 'absolute', top: '10%', right: '5%',
        width: '50vw', height: '50vw', maxWidth: '650px', maxHeight: '650px',
        background: 'var(--gradient-orb)', filter: 'blur(100px)',
        pointerEvents: 'none', opacity: 0.5,
        animation: 'orb-drift 25s ease-in-out infinite',
        zIndex: 0,
      }} />

      {/* ══════════════════════════════════════════════════════════════════
           MAIN CONTENT — Two-column hero grid
           Left:  Availability → Name → Typewriter Role → Bio → CTAs (View Projects + Resume) + HackerRank
           Right: Interactive Console (vertically centered)
           ══════════════════════════════════════════════════════════════════ */}
      <div className="container" style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hero-grid"
          style={{ width: '100%' }}
        >
          {/* ── LEFT COLUMN ─────────────────────────────────────────────── */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

            {/* Display Name — Hero Heading */}
            <motion.h1
              className="gradient-text"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              style={{
                fontSize: 'clamp(2.2rem, 7vw, 5.5rem)',
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
                margin: '0 0 var(--space-md) 0',
                wordBreak: 'break-word',
              }}
            >
              {profile.name || 'Dinindu Akalanka'}
            </motion.h1>

            {/* Role Subtitle — Dynamic Typewriter Generation Effect */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
              style={{
                fontSize: 'clamp(0.95rem, 3.2vw, 1.35rem)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                color: 'var(--accent-primary)',
                letterSpacing: '0.01em',
                margin: '0 0 var(--space-xl) 0',
                display: 'flex',
                alignItems: 'center',
                minHeight: '2.4rem',
              }}
            >
              <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                {typedRole}
                <span
                  style={{
                    display: 'inline-block',
                    width: '2.5px',
                    height: '1.1em',
                    backgroundColor: 'var(--accent-primary)',
                    marginLeft: '4px',
                    opacity: cursorVisible ? 1 : 0,
                    transition: 'opacity 0.1s ease',
                    boxShadow: '0 0 10px var(--accent-primary)',
                    borderRadius: '1px',
                  }}
                />
              </span>
            </motion.div>

            {/* Brief Bio */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.28 }}
              style={{
                fontSize: 'clamp(0.95rem, 2vw, var(--text-lg))',
                color: 'var(--text-secondary)',
                maxWidth: '520px',
                marginBottom: 'var(--space-2xl)',
                lineHeight: 1.7,
              }}
            >
              {profile.shortBio || 'Building at the intersection of design, engineering, and artificial intelligence.'}
            </motion.p>

            {/* CTA Buttons + Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
              className="hero-cta-group"
            >
              {/* Primary Action Button */}
              <a
                href="#projects"
                onClick={(e) => handleScroll(e, '#projects')}
                className="btn btn-primary btn-lg"
              >
                View Projects
                <span className="btn-arrow"><ArrowUpRight size={18} /></span>
              </a>

              {/* Download Resume Button */}
              {profile.resumeUrl && profile.resumeUrl !== '#' ? (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <Download size={16} />
                  Download Resume
                </a>
              ) : (
                <span
                  title="Resume coming soon"
                  className="btn btn-secondary btn-lg"
                  style={{ opacity: 0.6, cursor: 'not-allowed', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <Download size={16} />
                  Download Resume
                </span>
              )}

              {/* Vertical divider */}
              <span className="hero-cta-divider" style={{
                width: '1px', height: '24px',
                background: 'var(--border-color)',
                margin: '0 4px',
              }} />

              {/* Social Accounts (GitHub, LinkedIn, HackerRank) */}
              <div className="hero-social-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {profile.social?.github && (
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-icon"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <Github size={16} />
                  </a>
                )}
                {profile.social?.linkedin && (
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-icon"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
                <a
                  href={profile.social?.hackerrank || "https://www.hackerrank.com/profile/dinindu_akalanka"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-icon"
                  aria-label="HackerRank"
                  title="HackerRank Profile"
                >
                  <HackerRank size={16} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN — Console ────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            style={{ position: 'relative', display: 'flex', alignItems: 'center' }}
          >
            <InteractiveConsole />
          </motion.div>
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════
           MARQUEE — Full-bleed decorative transition into next section
           ══════════════════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{
          width: '100%',
          overflow: 'hidden',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: '12px 0',
          background: 'var(--bg-glass)',
          marginTop: 'auto',
          position: 'relative',
          zIndex: 1,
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
          {[marqueeText, marqueeText].map((text, i) => (
            <span
              key={i}
              style={{
                fontSize: 'clamp(0.85rem, 2vw, var(--text-base))',
                fontFamily: 'var(--font-heading)',
                fontWeight: 500,
                color: 'var(--text-tertiary)',
                letterSpacing: '0.03em',
                paddingRight: '2rem',
              }}
            >
              {text}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => handleScroll(e, '#about')}
        style={{
          position: 'absolute', bottom: '28px', left: '50%',
          transform: 'translateX(-50%)',
          color: 'var(--text-tertiary)', display: 'flex',
          flexDirection: 'column', alignItems: 'center',
          gap: '6px', textDecoration: 'none',
          fontSize: '10px', letterSpacing: '3px',
          fontFamily: 'var(--font-mono)', textTransform: 'uppercase',
          zIndex: 2,
        }}
      >
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}>
          <ArrowDown size={14} />
        </motion.div>
      </a>
    </section>
  );
}

export default Hero;
