import { motion } from 'framer-motion';
import { Mail, MapPin, Download } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] } })
};

function About() {
  const { profile } = usePortfolio();

  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>
          {/* Eyebrow */}
          <motion.div variants={fadeUp} custom={0} style={{ marginBottom: 'var(--space-3xl)' }}>
            <span className="text-eyebrow">About</span>
          </motion.div>

          {/* Asymmetric 40/60 Layout */}
          <div className="about-grid">
            {/* Left — Avatar (40%) */}
            <motion.div variants={fadeUp} custom={1} style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{
                position: 'relative',
                padding: '6px',
                borderRadius: 'var(--radius-2xl)',
                background: 'var(--bg-card)',
                border: '1px solid var(--card-border)',
                boxShadow: 'var(--shadow-md)',
                maxWidth: '320px',
                width: '100%',
              }}>
                <div style={{
                  width: '100%',
                  aspectRatio: '3/4',
                  borderRadius: 'calc(var(--radius-2xl) - 4px)',
                  overflow: 'hidden',
                  background: 'var(--bg-tertiary)',
                  position: 'relative',
                }}>
                  {profile.avatar ? (
                    <img src={profile.avatar} alt={profile.name || 'Avatar'} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div className="gradient-mesh-bg" style={{
                      width: '100%', height: '100%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(3rem, 8vw, 5rem)',
                        fontWeight: 900,
                        letterSpacing: '-0.03em',
                        background: 'rgba(255,255,255,0.1)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}>
                        {(profile.name || 'D').charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Right — Content (60%) */}
            <motion.div variants={fadeUp} custom={2}>
              <h2 style={{
                fontSize: 'var(--text-4xl)', fontWeight: 700,
                marginBottom: 'var(--space-xl)',
                letterSpacing: '-0.02em',
              }}>
                A bit about me
              </h2>

              {/* Pull-quote bio with left accent border */}
              <div style={{
                borderLeft: '3px solid var(--accent-primary)',
                paddingLeft: 'var(--space-xl)',
                marginBottom: 'var(--space-2xl)',
              }}>
                {/* Blank lines in the bio start a new paragraph (easier to scan) */}
                {(profile.bio || '').split(/\n\s*\n/).filter(Boolean).map((para, i, all) => (
                  <p key={para.slice(0, 24)} style={{
                    fontSize: 'var(--text-lg)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.8,
                    fontWeight: 400,
                    marginBottom: i < all.length - 1 ? 'var(--space-md)' : 0,
                  }}>
                    {para}
                  </p>
                ))}
              </div>

              {/* Info row — inline text, not glass cards */}
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xl)',
                marginBottom: 'var(--space-2xl)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={15} style={{ color: 'var(--accent-primary-light)' }} />
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    {profile.location || 'Sri Lanka'}
                  </span>
                </div>
                <a href={`mailto:${profile.email}`} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  color: 'var(--text-secondary)', textDecoration: 'none',
                }}>
                  <Mail size={15} style={{ color: 'var(--accent-secondary)' }} />
                  <span style={{ fontSize: '14px' }}>
                    {profile.email || 'akalankada2018@gmail.com'}
                  </span>
                </a>
              </div>

              {/* Resume */}
              {profile.resumeUrl && profile.resumeUrl !== '#' && (
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  Download Resume <Download size={14} />
                </a>
              )}
            </motion.div>
          </div>

          {/* Stats Strip — Moved here from Hero */}
          {profile.stats && profile.stats.length > 0 && (
            <motion.div
              variants={fadeUp} custom={3}
              className="stats-grid"
              style={{ '--stats-count': profile.stats.length }}
            >
              {profile.stats.map((stat, i) => (
                <div key={i} className="stats-item">
                  <div style={{
                    fontSize: 'var(--text-5xl)',
                    fontWeight: 900,
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '-0.03em',
                    lineHeight: 1,
                    marginBottom: '6px',
                    background: 'linear-gradient(135deg, #14b8a6 0%, #38bdf8 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '11px',
                    color: 'var(--text-tertiary)',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontWeight: 500,
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default About;
