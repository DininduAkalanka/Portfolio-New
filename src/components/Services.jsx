import { motion } from 'framer-motion';
import { Code, Brain, Palette, Smartphone, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import './Services.css';

const iconMap = {
  code: Code,
  brain: Brain,
  palette: Palette,
  lightbulb: Smartphone,
  mobile: Smartphone,
};

function ServiceCard({ service, index }) {
  const Icon = iconMap[service.icon?.toLowerCase()] || Code;

  return (
    <motion.li
      className="service-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="service-card__icon" aria-hidden="true">
        <Icon size={28} strokeWidth={1.8} />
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
    </motion.li>
  );
}

function Services() {
  const { services = [] } = usePortfolio();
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
            End-to-end solutions from concept to launch, specializing in modern web and AI products.
          </p>
        </motion.div>

        <ul className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Services;
