import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

const AUTOPLAY_DURATION = 6000;

function Testimonials() {
  const { testimonials } = usePortfolio();
  const [current, setCurrent] = useState(0);
  const [progressKey, setProgressKey] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
    setProgressKey((k) => k + 1);
  }, [testimonials.length]);

  const goPrev = useCallback(() => {
    setCurrent((cur) => (cur - 1 + testimonials.length) % testimonials.length);
    setProgressKey((k) => k + 1);
  }, [testimonials.length]);


  // Auto-advance
  useEffect(() => {
    if (!testimonials || testimonials.length <= 1) return;
    const timer = setInterval(next, AUTOPLAY_DURATION);
    return () => clearInterval(timer);
  }, [next, testimonials, progressKey]);

  if (!testimonials || testimonials.length === 0) return null;
  const t = testimonials[current];

  return (
    <section id="testimonials" className="section">
      {/* Section Number */}
      <div className="section-number" style={{ top: '5%', right: '3%' }}>07</div>

      <div className="container container-narrow" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Testimonials</span>
          <h2 style={{
            fontSize: 'var(--text-4xl)', fontWeight: 700,
            letterSpacing: '-0.02em', marginBottom: 'var(--space-3xl)',
          }}>
            Kind Words
          </h2>

          {/* Quote Card */}
          <div style={{
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-xl)',
            background: 'var(--bg-secondary)',
            overflow: 'hidden',
          }}>
            {/* Progress bar at top */}
            <div style={{
              height: '2px', width: '100%',
              background: 'var(--border-color)',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <motion.div
                key={progressKey}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: AUTOPLAY_DURATION / 1000, ease: 'linear' }}
                style={{
                  height: '100%',
                  background: 'var(--gradient-primary)',
                  position: 'absolute',
                  left: 0, top: 0,
                }}
              />
            </div>

            <div style={{ padding: 'clamp(28px, 5vw, 48px)' }}>
              {/* Large SVG Quote Mark */}
              <svg width="40" height="32" viewBox="0 0 40 32" fill="none" style={{ marginBottom: '24px', opacity: 0.12 }}>
                <path d="M0 32V20.8C0 9.28 6.72 2.24 16 0l1.6 4.8C11.2 6.72 8 11.2 8 16h8v16H0zm24 0V20.8C24 9.28 30.72 2.24 40 0l1.6 4.8C35.2 6.72 32 11.2 32 16h8v16H24z" fill="var(--text-primary)" />
              </svg>

              {/* Quote Text — Left-aligned */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p style={{
                    fontSize: 'clamp(16px, 2.2vw, 22px)',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.75,
                    marginBottom: '32px',
                    maxWidth: '640px',
                    fontStyle: 'normal',
                  }}>
                    "{t.content}"
                  </p>

                  {/* Author — Bottom right for asymmetry */}
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    flexWrap: 'wrap', gap: '16px',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '50%',
                        overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'var(--gradient-primary)',
                        fontSize: '17px', fontWeight: 700, color: 'white', flexShrink: 0,
                      }}>
                        {t.avatar
                          ? <img src={t.avatar} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : t.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{t.name}</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>{t.role}</div>
                      </div>
                    </div>

                    {/* Fraction counter + Nav */}
                    {testimonials.length > 1 && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '13px',
                          color: 'var(--text-tertiary)',
                          letterSpacing: '1px',
                        }}>
                          <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{current + 1}</span>
                          {' / '}
                          {testimonials.length}
                        </span>

                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={goPrev}
                            style={{
                              width: '32px', height: '32px', borderRadius: '50%',
                              border: '1px solid var(--border-color)', background: 'transparent',
                              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'var(--text-secondary)',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--btn-hover-bg)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            aria-label="Previous testimonial"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
                          </button>
                          <button
                            onClick={next}
                            style={{
                              width: '32px', height: '32px', borderRadius: '50%',
                              border: '1px solid var(--border-color)', background: 'transparent',
                              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              color: 'var(--text-secondary)',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--btn-hover-bg)'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            aria-label="Next testimonial"
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;
