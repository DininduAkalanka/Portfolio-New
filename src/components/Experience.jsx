import { motion } from 'framer-motion';
import { Calendar, MapPin, ExternalLink, BookOpen } from 'lucide-react';
import { Github } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';

function Experience() {
  const { experience } = usePortfolio();

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    if (dateStr.toLowerCase() === 'present') return 'Present';
    const parts = dateStr.split('-');
    if (parts.length < 2) return dateStr;
    const date = new Date(parts[0], parts[1] - 1);
    return date.toLocaleString('default', { month: 'short', year: 'numeric' });
  };

  const getYear = (dateStr) => {
    if (!dateStr || dateStr.toLowerCase() === 'present') return 'Now';
    return dateStr.split('-')[0];
  };

  return (
    <section id="experience" className="section section--accent-stripe">
      {/* Section Number */}
      <div className="section-number" style={{ top: '5%', right: '3%' }}>05</div>

      <div className="container container-narrow" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Background</span>
          <h2 style={{
            fontSize: 'var(--text-4xl)', fontWeight: 700,
            letterSpacing: '-0.02em', marginBottom: 'var(--space-md)',
          }}>
            Experience & Education
          </h2>
          <p style={{
            fontSize: 'var(--text-lg)', color: 'var(--text-secondary)',
            maxWidth: '500px', lineHeight: 1.7, marginBottom: 'var(--space-4xl)',
          }}>
            Professional journey, academic background, and key certifications.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="timeline-container">
          {/* Central Line */}
          <div className="timeline-line" />

          {experience && experience.map((exp, index) => {
            const isEven = index % 2 === 0;
            const year = getYear(exp.startDate);

            return (
              <motion.div
                key={exp.id || index}
                initial={{ opacity: 0, x: isEven ? -30 : 30, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`experience-item ${isEven ? 'experience-item--even' : 'experience-item--odd'}`}
              >
                {/* Year */}
                <div className="experience-year">
                  {year}
                </div>

                {/* Dot */}
                <div className="experience-dot">
                  <div className="experience-dot-inner" />
                </div>

                {/* Card Container */}
                <div className="experience-card-wrapper">
                  <ExperienceCard exp={exp} formatDate={formatDate} align={isEven ? 'right' : 'left'} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, formatDate, align }) {
  return (
    <div className={`experience-card experience-card--align-${align}`}>
      {/* Date Row */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '6px',
        marginBottom: '12px', flexWrap: 'wrap',
      }}>
        <Calendar size={12} style={{ color: 'var(--text-tertiary)' }} />
        <span style={{
          fontSize: '12px', color: 'var(--text-tertiary)',
          fontFamily: 'var(--font-mono)',
        }}>
          {formatDate(exp.startDate)} — {formatDate(exp.endDate)}
        </span>
        {exp.location && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            fontSize: '12px', color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-mono)', marginLeft: '6px',
          }}>
            <MapPin size={11} /> {exp.location}
          </span>
        )}
      </div>

      {/* Company Initial + Title */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        marginBottom: '12px',
      }}>
        {exp.logo ? (
          <a href={exp.companyUrl || '#'} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexShrink: 0 }}>
            <img src={exp.logo} alt={exp.company} loading="lazy" decoding="async" style={{
              width: '42px', height: '42px', borderRadius: 'var(--radius-sm)', objectFit: 'contain',
              background: '#fff', padding: '2px', border: '1px solid var(--border-color)'
            }} />
          </a>
        ) : (
          <div style={{
            width: '36px', height: '36px', borderRadius: 'var(--radius-md)',
            background: 'var(--bg-tertiary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-heading)',
            fontSize: '15px', fontWeight: 800,
            color: 'var(--accent-primary-light)',
            border: '1px solid var(--border-color)',
            flexShrink: 0,
          }}>
            {(exp.company || 'C').charAt(0)}
          </div>
        )}
        <div>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, margin: 0, lineHeight: 1.3 }}>
            {exp.role}
          </h3>
          <div style={{ fontSize: '13px', color: 'var(--accent-primary-light)', fontWeight: 500 }}>
            {exp.company}
          </div>
        </div>
      </div>

      <p style={{
        fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.65,
        marginBottom: exp.highlights?.length > 0 ? '14px' : '0',
      }}>
        {exp.description}
      </p>

      {exp.highlights && exp.highlights.length > 0 && (
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
          {exp.highlights.map((h, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '5px' }}>
              <span style={{
                width: '4px', height: '4px', borderRadius: '50%',
                background: 'var(--accent-secondary)', marginTop: '7px', flexShrink: 0,
              }} />
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{h}</span>
            </div>
          ))}
        </div>
      )}

      {(exp.liveUrl || exp.githubUrl || exp.curriculumUrl) && (
        <div style={{
          display: 'flex', gap: '8px',
          marginTop: '16px', paddingTop: '12px',
          borderTop: '1px solid var(--border-color)',
        }}>
          {exp.liveUrl && exp.liveUrl !== '#' && (
            <a href={exp.liveUrl}
              target="_blank" rel="noopener noreferrer"
              className="btn btn-portfolio-primary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
              Live Demo <ExternalLink size={11} />
            </a>
          )}
          {exp.githubUrl && exp.githubUrl !== '#' && (
            <a href={exp.githubUrl}
              target="_blank" rel="noopener noreferrer"
              className="btn btn-portfolio-secondary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
              Source <Github size={11} />
            </a>
          )}
          {exp.curriculumUrl && exp.curriculumUrl !== '#' && (
            <a href={exp.curriculumUrl}
              target="_blank" rel="noopener noreferrer"
              className="btn btn-portfolio-secondary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textDecoration: 'none' }}>
              Curriculum <BookOpen size={11} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export default Experience;
