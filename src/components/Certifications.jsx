import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/free-mode';

function CertificationCard({ cert, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: 0 }} // Removed staggered delay to avoid visual glitches in infinite loop
      style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxShadow: 'var(--shadow-sm)',
        transition: 'all var(--transition-normal)',
        userSelect: 'none' // Better for freeMode dragging
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.borderColor = 'var(--accent-primary)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.borderColor = 'var(--border-color)';
      }}
    >
      {/* Large Certificate Cover Image */}
      <div style={{
        width: '100%',
        height: '210px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        marginBottom: '20px',
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}>
        {cert.image ? (
          <img 
            src={cert.image} 
            alt={`${cert.title} Certificate`} 
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', pointerEvents: 'none' }} 
          />
        ) : (
          <Award size={48} color="var(--border-color)" />
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{
          fontSize: '18px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '10px',
          lineHeight: 1.3
        }}>{cert.title}</h3>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {cert.issuerLogo ? (
            <img src={cert.issuerLogo} alt={cert.issuer} style={{ width: '16px', height: '16px', objectFit: 'contain' }} />
          ) : (
            <Award size={14} color="var(--accent-primary)" />
          )}
          <span style={{ fontSize: '14px', color: 'var(--accent-primary-light)', fontWeight: 500 }}>{cert.issuer}</span>
          <span style={{ fontSize: '14px', color: 'var(--text-tertiary)' }}>•</span>
          <span style={{ fontSize: '14px', color: 'var(--text-tertiary)' }}>{cert.date}</span>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-portfolio-secondary"
            style={{ width: '100%', justifyContent: 'center', padding: '10px 16px', fontSize: '14px', cursor: 'pointer' }}
          >
            Verify Credential <ExternalLink size={14} style={{ marginLeft: '6px' }} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

function Certifications() {
  const { certifications = [], profile = {} } = usePortfolio();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (certifications.length === 0) return null;

  return (
    <section id="certifications" className="section bg-secondary" style={{ position: 'relative' }}>
      
      {/* Custom styles for Swiper Pagination and Smooth Scroll */}
      <style>{`
        /* Continuous marquee timing */
        .certifications-swiper-container .swiper-wrapper {
          transition-timing-function: linear !important;
        }

        /* Swiper base layout */
        .certifications-swiper-container .swiper {
          padding-bottom: 52px;
          overflow: visible;
        }

        .certifications-swiper-container .swiper-pagination {
          bottom: 0 !important;
          /* No gap — dynamicBullets uses transform:scale() internally, gap fights it */
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Base bullet — inactive */
        .certifications-swiper-container .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--border-color);
          opacity: 1;
          margin: 0 4px !important;
          transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1),
                      height 0.35s cubic-bezier(0.4, 0, 0.2, 1),
                      opacity 0.35s ease,
                      background 0.35s ease,
                      border-radius 0.35s ease;
          flex-shrink: 0;
        }

        /* Active bullet — expands to pill */
        .certifications-swiper-container .swiper-pagination-bullet-active {
          background: var(--accent-primary);
          width: 26px !important;
          border-radius: 4px !important;
          opacity: 1 !important;
        }

        /* Immediate neighbours — slightly faded */
        .certifications-swiper-container .swiper-pagination-bullet-active-prev,
        .certifications-swiper-container .swiper-pagination-bullet-active-next {
          width: 8px !important;
          height: 8px !important;
          opacity: 0.55 !important;
        }

        /* Outer neighbours — small peek dots */
        .certifications-swiper-container .swiper-pagination-bullet-active-prev-prev,
        .certifications-swiper-container .swiper-pagination-bullet-active-next-next {
          width: 5px !important;
          height: 5px !important;
          opacity: 0.25 !important;
        }

        /* Mobile: slightly smaller but same dynamic effect */
        @media (max-width: 576px) {
          .certifications-swiper-container .swiper-pagination-bullet {
            width: 7px;
            height: 7px;
            margin: 0 3px !important;
          }
          .certifications-swiper-container .swiper-pagination-bullet-active {
            width: 22px !important;
          }
        }
      `}</style>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="section-header"
          style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Credentials</span>
          <h2 style={{
            fontSize: 'var(--text-4xl)', fontWeight: 700,
            letterSpacing: '-0.02em', marginBottom: 'var(--space-sm)',
            color: 'var(--text-primary)'
          }}>
            Certifications & Achievements
          </h2>
          <p style={{
            fontSize: 'var(--text-lg)', color: 'var(--text-secondary)',
            maxWidth: '600px', margin: '0 auto', lineHeight: 1.6
          }}>
            Verified professional credentials showcasing my continuous learning and expertise in modern technologies.
          </p>
        </motion.div>

        {mounted && (
          <div className="certifications-swiper-container" style={{ marginBottom: 'var(--space-xl)' }}>
            <Swiper
              modules={[Pagination, Autoplay, FreeMode]}
              spaceBetween={24}
              slidesPerView={1.15}
              centeredSlides={false}
              pagination={{
                clickable: true,
                dynamicBullets: true,
                dynamicMainBullets: 3,
              }}
              loop={true}
              speed={4000}
              freeMode={true}
              grabCursor={true}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                576: { slidesPerView: 2.15 },
                768: { slidesPerView: 2.5 },
                1024: {
                  slidesPerView: 3,
                  allowTouchMove: certifications.length > 3,
                  // Keep same dynamicBullets config — do NOT pass boolean here
                  pagination: {
                    clickable: true,
                    dynamicBullets: true,
                    dynamicMainBullets: 3,
                  },
                }
              }}
            >
              {certifications.map((cert, index) => (
                <SwiperSlide key={cert.id || index} style={{ height: 'auto' }}>
                  <CertificationCard cert={cert} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}

        {profile.certificationsUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ textAlign: 'center' }}
          >
            <a
              href={profile.certificationsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-portfolio-primary"
              style={{ display: 'inline-flex', padding: '12px 32px' }}
            >
              View All Certifications on LinkedIn <ExternalLink size={18} style={{ marginLeft: '8px' }} />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Certifications;
