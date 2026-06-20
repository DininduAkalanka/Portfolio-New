import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Brain, Palette, Lightbulb } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

// Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const defaultServices = [
  { id: '1', icon: 'code', title: 'Full Stack Development', description: 'End-to-end web application development using modern frameworks and best practices.', features: ['React & Next.js', 'Node.js & Python', 'Database Design', 'API Development'] },
  { id: '2', icon: 'brain', title: 'AI & Machine Learning', description: 'Custom AI solutions from model training to production deployment.', features: ['Model Training', 'NLP & Computer Vision', 'LLM Integration', 'Data Pipelines'] },
  { id: '3', icon: 'palette', title: 'UI/UX Design', description: 'Premium interface design with focus on user experience and conversion.', features: ['Design Systems', 'Prototyping', 'User Research', 'Responsive Design'] },
  { id: '4', icon: 'lightbulb', title: 'Technical Consulting', description: 'Architecture guidance and strategic technical advisory for startups and teams.', features: ['System Architecture', 'Code Reviews', 'Tech Strategy', 'Performance Optimization'] }
];

const IconMap = {
  code: Code,
  brain: Brain,
  palette: Palette,
  lightbulb: Lightbulb
};

function ServiceCard({ service, index }) {
  const IconComponent = IconMap[service.icon?.toLowerCase()] || Code;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '40px 24px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        textAlign: 'left',
        boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.06)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.02)';
      }}
    >
      <div style={{
        marginBottom: '24px',
        color: 'var(--accent-primary)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
      }}>
        <IconComponent size={36} strokeWidth={1.8} />
      </div>
      
      <h3 style={{
        fontSize: '18px',
        fontWeight: 600,
        color: 'var(--text-primary)',
        marginBottom: '16px',
        letterSpacing: '-0.01em',
        lineHeight: 1.3
      }}>
        {service.title}
      </h3>
      
      <p style={{
        fontSize: '15px',
        color: 'var(--text-secondary)',
        lineHeight: 1.6,
        marginBottom: service.features && service.features.length > 0 ? '20px' : '0',
      }}>
        {service.description}
      </p>

      {service.features && service.features.length > 0 && (
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          marginTop: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {service.features.map((feature, fIdx) => (
            <li key={fIdx} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              color: 'var(--text-secondary)',
            }}>
              <span style={{
                width: '16px', height: '16px', borderRadius: '50%',
                background: 'rgba(13, 148, 136, 0.1)',
                border: '1px solid rgba(13, 148, 136, 0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <svg width="8" height="8" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="var(--accent-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              {feature}
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
}

function Services() {
  const { services } = usePortfolio();
  
  // To avoid hydration mismatch or Swiper rendering issues on first paint, wait for mount
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const displayServices = services && services.length > 0 ? services : defaultServices;

  // Let's use the exact Amplifyn copy if the user wants it to look like that,
  // or we map their existing services into this card format.
  // The defaultServices above was modified to roughly match the screenshot titles for full effect.

  return (
    <section id="services" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      
      {/* Custom styles for Swiper Pagination */}
      <style>{`
        /* Fix Pagination Positioning */
        .services-swiper-container .swiper {
          padding-bottom: 60px;
          overflow: visible; /* Let slides peek out on mobile */
        }
        
        .services-swiper-container .swiper-pagination {
          bottom: 0 !important;
        }

        .services-swiper-container .swiper-pagination-bullet {
          width: 24px;
          height: 6px;
          border-radius: 4px;
          background: var(--border-color);
          opacity: 1;
          transition: all 0.3s ease;
        }
        
        .services-swiper-container .swiper-pagination-bullet-active {
          background: var(--accent-primary);
          width: 32px;
        }

        /* Responsive Section Header */
        .services-header {
          text-align: left;
          margin-bottom: var(--space-2xl);
        }
        @media (min-width: 768px) {
          .services-header {
            text-align: center;
          }
        }
      `}</style>

      {/* Section Number */}
      <div className="section-number" style={{ top: '5%', left: '3%' }}>06</div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="services-header"
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Services</span>
          <h2 style={{
            fontSize: 'var(--text-4xl)', fontWeight: 700,
            letterSpacing: '-0.02em', marginBottom: 'var(--space-md)',
            color: 'var(--text-primary)'
          }}>
            What I Do
          </h2>
          <p style={{
            fontSize: '18px', color: 'var(--text-secondary)',
            maxWidth: '600px', margin: '0 auto', lineHeight: 1.7,
          }}>
            End-to-end solutions from concept to launch, specializing in modern web and AI products.
          </p>
        </motion.div>

        {mounted && (
          <div className="services-swiper-container">
            <Swiper
              modules={[Pagination]}
              spaceBetween={24}
              slidesPerView={1.15}
              centeredSlides={false}
              pagination={{ clickable: true }}
              breakpoints={{
                576: { slidesPerView: 2.15 },
                768: { slidesPerView: 3 },
                1024: {
                  slidesPerView: 4,
                  allowTouchMove: displayServices.length > 4,
                  pagination: displayServices.length > 4, 
                }
              }}
            >
              {displayServices.map((service, index) => (
                <SwiperSlide key={service.id || index} style={{ height: 'auto' }}>
                  <ServiceCard service={service} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </section>
  );
}

export default Services;
