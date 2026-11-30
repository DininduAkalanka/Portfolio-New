import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Brain, Palette, Smartphone, Cloud, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { usePortfolio } from '../context/PortfolioContext';
import { useMediaQuery } from '../hooks/useMediaQuery';
import './Services.css';

const iconMap = {
  code: Code,
  brain: Brain,
  palette: Palette,
  lightbulb: Smartphone,
  mobile: Smartphone,
  cloud: Cloud,
};

function ServiceCard({ service }) {
  const Icon = iconMap[service.icon?.toLowerCase()] || Code;

  return (
    <article className="service-card">
      <span className="service-card__icon" aria-hidden="true">
        <Icon size={26} strokeWidth={1.8} />
      </span>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__description">{service.description}</p>

      {service.features?.length > 0 && (
        <ul className="service-card__features">
          {service.features.map((feature) => (
            <li key={feature}>
              <Check size={14} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* Evidence: where this capability has actually been shipped */}
      {service.proof && (
        <p className="service-card__proof">
          <span className="service-card__proof-label">Applied in</span>
          {service.proof}
        </p>
      )}
    </article>
  );
}

/** Phones: swipeable, never auto-advancing; peek of the next card hints at swiping. */
function ServicesCarousel({ services }) {
  const [swiper, setSwiper] = useState(null);

  return (
    <div className="services-carousel" role="region" aria-roledescription="carousel" aria-label="Services">
      <Swiper
        className="services-swiper"
        modules={[Pagination, A11y, Keyboard]}
        onSwiper={setSwiper}
        slidesPerView={1.1}
        spaceBetween={14}
        grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ el: '.services-swiper-pagination', clickable: true }}
        a11y={{
          enabled: true,
          prevSlideMessage: 'Previous service',
          nextSlideMessage: 'Next service',
          slideLabelMessage: '{{index}} of {{slidesLength}}',
        }}
      >
        {services.map((service) => (
          <SwiperSlide key={service.id}>
            <ServiceCard service={service} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="carousel-controls">
        <button type="button" className="carousel-btn" onClick={() => swiper?.slidePrev()} aria-label="Previous service">
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="services-swiper-pagination carousel-pagination" />
        <button type="button" className="carousel-btn" onClick={() => swiper?.slideNext()} aria-label="Next service">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function Services() {
  const { services = [] } = usePortfolio();
  const isPhone = useMediaQuery('(max-width: 767px)');
  if (services.length === 0) return null;

  return (
    <section id="services" className="section">
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="services-header"
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Services</span>
          <h2 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 'var(--space-md)' }}>
            What I Do
          </h2>
          <p className="services-header__subtitle">
            The four areas I deliver in, each backed by work I've shipped.
          </p>
        </motion.div>

        {isPhone ? (
          <ServicesCarousel services={services} />
        ) : (
          <ul className="services-grid">
            {services.map((service, index) => (
              <motion.li
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                <ServiceCard service={service} />
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default Services;
