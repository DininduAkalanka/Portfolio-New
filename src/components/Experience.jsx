import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink, BookOpen } from 'lucide-react';
import { Github } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import './Experience.css';

/** "2023-01" -> "Jan 2023"; free text ("Present", "2027 (Expected)") passes through. */
function formatDate(value) {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  const date = new Date(Number(match[1]), Number(match[2]) - 1);
  return date.toLocaleString('en-US', { month: 'short', year: 'numeric' });
}

function ExperienceItem({ exp, index }) {
  const links = [
    exp.liveUrl && { href: exp.liveUrl, label: 'Live Demo', icon: <ExternalLink size={12} aria-hidden="true" />, primary: true },
    exp.githubUrl && { href: exp.githubUrl, label: 'Source', icon: <Github size={12} aria-hidden="true" /> },
    exp.curriculumUrl && { href: exp.curriculumUrl, label: 'Curriculum', icon: <BookOpen size={12} aria-hidden="true" /> },
  ].filter((l) => l && l.href !== '#');

  return (
    <motion.li
      className="xp-item"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="xp-dot" aria-hidden="true" />

      <article className="xp-card">
        <header className="xp-card__header">
          {exp.logo ? (
            <a
              href={exp.companyUrl || undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="xp-card__logo"
              aria-label={`${exp.company} website`}
            >
              <img src={exp.logo} alt="" width="44" height="44" loading="lazy" decoding="async" />
            </a>
          ) : (
            <span className="xp-card__logo xp-card__logo--initial" aria-hidden="true">
              {(exp.company || '?').charAt(0)}
            </span>
          )}

          <div className="xp-card__heading">
            <h3 className="xp-card__role">{exp.role}</h3>
            <p className="xp-card__company">{exp.company}</p>
          </div>

          <div className="xp-card__meta">
            <span>
              <Calendar size={12} aria-hidden="true" />
              <time>{formatDate(exp.startDate)}</time> – <time>{formatDate(exp.endDate)}</time>
            </span>
            {exp.location && (
              <span>
                <MapPin size={12} aria-hidden="true" /> {exp.location}
              </span>
            )}
          </div>
        </header>

        {exp.description && <p className="xp-card__description">{exp.description}</p>}

        {exp.highlights?.length > 0 && (
          <ul className="xp-card__highlights">
            {exp.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        )}

        {links.length > 0 && (
          <div className="xp-card__links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-sm ${l.primary ? 'btn-portfolio-primary' : 'btn-portfolio-secondary'}`}
              >
                {l.label} {l.icon}
              </a>
            ))}
          </div>
        )}
      </article>
    </motion.li>
  );
}

function Experience() {
  const { experience = [] } = usePortfolio();

  return (
    <section id="experience" className="section section--accent-stripe">
      <div className="container container-narrow" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="xp-header"
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Background</span>
          <h2 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 'var(--space-md)' }}>
            Experience & Education
          </h2>
          <p className="xp-header__subtitle">Professional work and academic background.</p>
        </motion.div>

        <ol className="xp-timeline">
          {experience.map((exp, index) => (
            <ExperienceItem key={exp.id || index} exp={exp} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
