import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { usePortfolio } from '../context/PortfolioContext';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';
import './Certifications.css';

const AUTOPLAY_DELAY_MS = 4500;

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
 * Accessible auto-rotating carousel (WAI-ARIA APG carousel pattern, WCAG 2.2.2):
 * - visible play/pause button whose label + icon reflect the state; once the
 *   visitor pauses, it stays paused until they press play again
 * - temporarily pauses on hover and while keyboard focus is inside
 * - stops rotating while the section is off-screen
 * - never autoplays for prefers-reduced-motion users (they can opt in)
 */
function Certifications() {
  const { certifications = [], profile = {} } = usePortfolio();
  const reduceMotion = usePrefersReducedMotion();
  const [swiper, setSwiper] = useState(null);
  const [playPreference, setPlayPreference] = useState(null); // null = default
  const sectionRef = useRef(null);
  const inViewRef = useRef(false);

  const playing = playPreference ?? !reduceMotion;

  // Start/stop autoplay from: the visitor's choice + whether the section is on screen
  useEffect(() => {
    if (!swiper || !sectionRef.current) return undefined;
    const sync = () => {
      if (swiper.destroyed) return;
      if (playing && inViewRef.current) swiper.autoplay.start();
      else swiper.autoplay.stop();
    };
    const io = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
      sync();
    }, { threshold: 0.2 });
    io.observe(sectionRef.current);
    sync();
    return () => io.disconnect();
  }, [swiper, playing]);

  if (certifications.length === 0) return null;

  // Pause while keyboard focus is inside; resume only if the visitor hasn't paused
  const onFocusIn = () => {
    if (swiper?.autoplay.running) swiper.autoplay.pause();
  };
  const onFocusOut = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget) && playing && swiper?.autoplay.running) {
      swiper.autoplay.resume();
    }
  };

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
          onFocus={onFocusIn}
          onBlur={onFocusOut}
        >
          <Swiper
            className="cert-swiper"
            modules={[Autoplay, Pagination, A11y, Keyboard]}
            onSwiper={setSwiper}
            loop={certifications.length > 4}
            speed={reduceMotion ? 0 : 650}
            spaceBetween={16}
            slidesPerView={1.12}
            grabCursor
            keyboard={{ enabled: true, onlyInViewport: true }}
            autoplay={{ delay: AUTOPLAY_DELAY_MS, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ el: '.cert-swiper-pagination', type: 'fraction' }}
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
            <button type="button" className="carousel-btn" onClick={() => swiper?.slidePrev()} aria-label="Previous certificate">
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <div className="cert-swiper-pagination carousel-fraction" aria-hidden="true" />
            <button type="button" className="carousel-btn" onClick={() => swiper?.slideNext()} aria-label="Next certificate">
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {profile.certificationsUrl && (
          <div className="cert-footer">
            <a href={profile.certificationsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-primary">
              View all on LinkedIn <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default Certifications;
