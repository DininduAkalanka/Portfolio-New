import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import { usePortfolio } from '../context/PortfolioContext';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import './Certifications.css';

// Continuous glide (same feel as the original site): no pause between cards,
// each card takes MARQUEE_SPEED_MS to slide past with linear easing.
const MARQUEE_SPEED_MS = 4000;
// Arrow buttons move one card quickly, even in the middle of a glide.
const ARROW_SPEED_MS = 450;

function CertificationCard({ cert }) {
  return (
    <article className="cert-card">
      <div className="cert-card__image">
        {cert.image ? (
          <img src={cert.image} alt={`${cert.title} certificate`} loading="lazy" decoding="async" />
        ) : (
          <Award size={40} aria-hidden="true" />
        )}
      </div>

      <div className="cert-card__body">
        <h3 className="cert-card__title">{cert.title}</h3>
        <p className="cert-card__issuer">{cert.issuer}</p>
        {cert.date && <p className="cert-card__date">{cert.date}</p>}
      </div>

      {cert.credentialUrl && (
        <a
          href={cert.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-portfolio-secondary cert-card__verify"
          aria-label={`Verify ${cert.title} credential (opens in a new tab)`}
        >
          Verify credential <ExternalLink size={14} aria-hidden="true" />
        </a>
      )}
    </article>
  );
}

/**
 * Continuously gliding certificate carousel, made accessible (WCAG 2.2.2):
 * - visible play/pause button whose label + icon reflect the state; once the
 *   visitor pauses, it stays paused until they press play again
 * - temporarily pauses on hover and while keyboard focus is inside
 * - stops rotating while the section is off-screen
 * - never autoplays for prefers-reduced-motion users (they can opt in)
 */
function Certifications() {
  const { certifications = [], profile = {} } = usePortfolio();
  const reduceMotion = usePrefersReducedMotion();
  // Swiper is an external, mutable instance: keep it in a ref; `ready` re-runs effects once it exists
  const swiperRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [playPreference, setPlayPreference] = useState(null); // null = default
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const sectionRef = useRef(null);
  const runRef = useRef(false);
  const frozenRef = useRef(false); // a glide was stopped mid-card and should be finished on resume

  const playing = playPreference ?? !reduceMotion;
  // Glide only when the visitor allows it, the section is visible, and they
  // aren't pointing at or keyboard-navigating inside the cards.
  const shouldRun = playing && inView && !hovered && !focused;

  // Track visibility (no motion while off-screen)
  useEffect(() => {
    if (!sectionRef.current) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  // Stop the strip exactly where it is (instead of letting the current 4s card finish).
  const freeze = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed || !swiper.animating) return;
    const current = swiper.getTranslate();
    swiper.setTransition(0);
    swiper.setTranslate(current);
    swiper.animating = false;
    frozenRef.current = true;
  }, []);

  // Continue gliding at a constant pace: finish an interrupted card first, then carry on.
  const glide = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    if (frozenRef.current) {
      frozenRef.current = false;
      const cardStep = Math.abs((swiper.snapGrid[1] ?? 0) - (swiper.snapGrid[0] ?? 0)) || 1;
      const remaining = Math.abs(swiper.getTranslate() + swiper.snapGrid[swiper.snapIndex]);
      if (remaining > 1) {
        swiper.slideTo(swiper.activeIndex, Math.max(80, Math.round((MARQUEE_SPEED_MS * remaining) / cardStep)));
        return;
      }
    }
    swiper.slideNext(MARQUEE_SPEED_MS);
  }, []);

  // Motion engine: whenever a slide finishes, start the next one — if still allowed.
  // (Owning this loop avoids races with Swiper's Autoplay module, which could stall.)
  useEffect(() => {
    const swiper = swiperRef.current;
    if (!ready || !swiper) return undefined;
    const onTransitionEnd = () => {
      if (runRef.current && !swiper.destroyed) swiper.slideNext(MARQUEE_SPEED_MS);
    };
    swiper.on('transitionEnd', onTransitionEnd);
    return () => swiper.off('transitionEnd', onTransitionEnd);
  }, [ready]);

  // React to play/pause, hover, focus and visibility changes immediately
  useEffect(() => {
    runRef.current = shouldRun;
    const swiper = swiperRef.current;
    if (!ready || !swiper || swiper.destroyed) return;
    if (!shouldRun) freeze();
    else if (!swiper.animating) glide();
  }, [shouldRun, ready, freeze, glide]);

  // Arrow buttons: respond instantly, interrupting a glide if necessary
  const step = (direction) => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;
    freeze();
    frozenRef.current = false;
    if (direction > 0) swiper.slideNext(ARROW_SPEED_MS);
    else swiper.slidePrev(ARROW_SPEED_MS);
  };

  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="section"
      style={{ background: 'var(--bg-secondary)' }}
      aria-labelledby="certifications-title"
    >
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="cert-header"
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Credentials</span>
          <h2 id="certifications-title" style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 'var(--space-sm)' }}>
            Certifications
          </h2>
          <p className="cert-header__subtitle">
            Verified coursework in deep learning, LLM applications and modern web development.
          </p>
        </motion.div>

        <div
          className="cert-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Certifications"
        >
          {/* Hover / keyboard focus on the cards pauses the glide; the controls below don't */}
          <div
            className="cert-viewport"
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
          >
          <Swiper
            className="cert-swiper cert-swiper--marquee"
            modules={[A11y, Keyboard]}
            onSwiper={(instance) => {
              swiperRef.current = instance;
              setReady(true);
            }}
            loop={certifications.length > 4}
            speed={reduceMotion ? 300 : MARQUEE_SPEED_MS}
            spaceBetween={16}
            slidesPerView={1.12}
            grabCursor
            keyboard={{ enabled: true, onlyInViewport: true }}
            a11y={{
              enabled: true,
              prevSlideMessage: 'Previous certificate',
              nextSlideMessage: 'Next certificate',
              slideLabelMessage: '{{index}} of {{slidesLength}}',
            }}
            breakpoints={{
              560: { slidesPerView: 2, spaceBetween: 18 },
              960: { slidesPerView: 3, spaceBetween: 20 },
              1280: { slidesPerView: 4, spaceBetween: 20 },
            }}
          >
            {certifications.map((cert) => (
              <SwiperSlide key={cert.id}>
                <CertificationCard cert={cert} />
              </SwiperSlide>
            ))}
          </Swiper>
          </div>

          <div className="carousel-controls">
            <button
              type="button"
              className="carousel-btn"
              onClick={() => setPlayPreference(!playing)}
              aria-label={playing ? 'Pause automatic slide show' : 'Start automatic slide show'}
              title={playing ? 'Pause' : 'Play'}
            >
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            </button>
            <button type="button" className="carousel-btn" onClick={() => step(-1)} aria-label="Previous certificate">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button type="button" className="carousel-btn" onClick={() => step(1)} aria-label="Next certificate">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {profile.certificationsUrl && (
          <div className="cert-footer">
            <a href={profile.certificationsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-primary cert-footer__cta">
              View All Certifications on LinkedIn <ExternalLink size={18} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Certifications;
