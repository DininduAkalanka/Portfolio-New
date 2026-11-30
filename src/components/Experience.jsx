import { motion } from 'framer-motion';
import { MapPin, ExternalLink, BookOpen, GraduationCap, Briefcase } from 'lucide-react';
import { Github } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import './Experience.css';

/** "2023-01" -> "Jan 2023"; free text ("Present", "2027 (Expected)") passes through. */
function formatDate(value) {
  if (!value) return '';
  const match = /^(\d{4})-(\d{2})$/.exec(value);
  if (!match) return value;
  return new Date(Number(match[1]), Number(match[2]) - 1).toLocaleString('en-US', { month: 'short', year: 'numeric' });
}

/** "Label: detail" -> { label, text }; plain strings -> { text } */
function splitHighlight(h) {
  const m = /^([^:]{2,40}):\s+(.+)$/.exec(h);
  return m ? { label: m[1], text: m[2] } : { text: h };
}

const TYPE_META = {
  education: { label: 'Education', Icon: GraduationCap },
  work: { label: 'Experience', Icon: Briefcase },
};

function ExperienceItem({ exp, index }) {
  const type = TYPE_META[exp.type] || TYPE_META.work;
  const isCurrent = /present|expected/i.test(exp.endDate || '');
  const highlights = (exp.highlights || []).map(splitHighlight);
  const allLabelled = highlights.length > 0 && highlights.every((h) => h.label);

  const links = [
    exp.curriculumUrl && { href: exp.curriculumUrl, label: 'View curriculum', icon: <BookOpen size={14} aria-hidden="true" /> },
    exp.liveUrl && { href: exp.liveUrl, label: 'Live demo', icon: <ExternalLink size={14} aria-hidden="true" /> },
    exp.githubUrl && { href: exp.githubUrl, label: 'Source', icon: <Github size={14} aria-hidden="true" /> },
  ].filter((l) => l && l.href !== '#');

  return (
    <motion.li
      className={`xp-item xp-item--${exp.type || 'work'}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Left rail: type, period, location */}
      <div className="xp-meta">
        <span className="xp-node" aria-hidden="true"><type.Icon size={16} /></span>
        <span className="xp-type">{type.label}</span>
        <span className="xp-period">
          <time>{formatDate(exp.startDate)}</time> – <time>{formatDate(exp.endDate)}</time>
        </span>
        {exp.location && (
          <span className="xp-location"><MapPin size={12} aria-hidden="true" /> {exp.location}</span>
        )}
        {isCurrent && <span className="xp-status">{exp.type === 'education' ? 'In progress' : 'Current'}</span>}
      </div>

      <article className="xp-card">
        <header className="xp-card__header">
          {exp.logo ? (
            <a href={exp.companyUrl || undefined} target="_blank" rel="noopener noreferrer"
              className="xp-card__logo" aria-label={`${exp.company} website`}>
              <img src={exp.logo} alt="" width="52" height="52" loading="lazy" decoding="async" />
            </a>
          ) : (
            <span className="xp-card__logo xp-card__logo--initial" aria-hidden="true">{(exp.company || '?').charAt(0)}</span>
          )}
          <div className="xp-card__heading">
            <h3 className="xp-card__role">{exp.role}</h3>
            {exp.companyUrl ? (
              <a className="xp-card__company" href={exp.companyUrl} target="_blank" rel="noopener noreferrer">{exp.company}</a>
            ) : (
              <p className="xp-card__company">{exp.company}</p>
            )}
          </div>
        </header>

        {exp.description && <p className="xp-card__description">{exp.description}</p>}

        {highlights.length > 0 && (allLabelled ? (
          <ul className="xp-facts">
            {highlights.map((h) => (
              <li key={h.label} className="xp-fact">
                <span className="xp-fact__label">{h.label}</span>
                <span className="xp-fact__text">{h.text}</span>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="xp-card__highlights">
            {highlights.map((h) => (
              <li key={h.text}>{h.label && <strong>{h.label}: </strong>}{h.text}</li>
            ))}
          </ul>
        ))}

        {exp.skills?.length > 0 && (
          <ul className="xp-skills" aria-label="Technologies">
            {exp.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        )}

        {links.length > 0 && (
          <div className="xp-card__links">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-portfolio-secondary">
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
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="xp-header"
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Background</span>
          <h2 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 'var(--space-md)' }}>
            Education & Experience
          </h2>
          <p className="xp-header__subtitle">Academic foundation and hands-on professional work.</p>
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
