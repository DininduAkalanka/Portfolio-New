import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import './Certifications.css';

const INITIAL_VISIBLE = 6;

function CertificationCard({ cert }) {
  return (
    <li className="cert-card">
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
    </li>
  );
}

function Certifications() {
  const { certifications = [], profile = {} } = usePortfolio();
  const [showAll, setShowAll] = useState(false);

  if (certifications.length === 0) return null;

  // Desktop shows 6 until expanded; phones show 3 (hidden via CSS) to keep the page short.
  const visible = showAll ? certifications : certifications.slice(0, INITIAL_VISIBLE);

  return (
    <section id="certifications" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="cert-header"
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Credentials</span>
          <h2 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 'var(--space-sm)' }}>
            Certifications
          </h2>
          <p className="cert-header__subtitle">
            Verified coursework in deep learning, LLM applications and modern web development.
          </p>
        </motion.div>

        <ul className={`cert-grid${showAll ? ' cert-grid--expanded' : ''}`}>
          {visible.map((cert) => <CertificationCard key={cert.id} cert={cert} />)}
        </ul>

        <div className="cert-footer">
          {certifications.length > 3 && (
            <button
              type="button"
              // With <= 6 certificates everything already fits on desktop; only phones need the toggle
              className={`btn btn-secondary${certifications.length <= INITIAL_VISIBLE ? ' cert-toggle--phone-only' : ''}`}
              onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
              {showAll ? 'Show fewer' : `Show all ${certifications.length} certifications`}
            </button>
          )}
          {profile.certificationsUrl && (
            <a href={profile.certificationsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-primary">
              View on LinkedIn <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
