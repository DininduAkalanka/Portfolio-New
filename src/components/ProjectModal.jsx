import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { Github } from './Icons';

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);


  return createPortal(
    <motion.div
      className="project-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 500 }}
    >
      <motion.div
        className="surface-card project-modal-card"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={(e) => e.stopPropagation()}
        style={{ width: '90%', maxWidth: '800px', maxHeight: '85vh', overflow: 'auto', padding: '32px', borderRadius: 'var(--radius-2xl)', position: 'relative' }}
      >
        <button onClick={onClose} className="btn btn-secondary btn-icon" style={{ position: 'absolute', top: '16px', right: '16px', width: '32px', height: '32px', borderRadius: '50%', zIndex: 2 }} aria-label="Close modal">
          <X size={16} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))', gap: '28px', alignItems: 'start' }}>
          {/* Image */}
          <div>
            {project.image ? (
              <img src={project.image} alt={project.title} style={{ width: '100%', height: '320px', objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginBottom: '16px' }} />
            ) : (
              <div style={{ width: '100%', height: '280px', borderRadius: 'var(--radius-lg)', background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(34,211,238,0.04))', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="url(#pm)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.4 }}>
                  <defs><linearGradient id="pm" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#c7d2fe" /><stop offset="100%" stopColor="#67e8f9" /></linearGradient></defs>
                  <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />
                </svg>
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', letterSpacing: '1px', textTransform: 'uppercase', padding: '3px 10px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
                {project.category}
              </span>
            </div>

            <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: '12px', letterSpacing: '-0.02em' }}>
              {project.title}
            </h2>

            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '20px' }}>
              {project.description || project.shortDescription}
            </p>

            {/* Tags */}
            {project.tags && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {project.liveUrl && project.liveUrl !== '#' && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-primary btn-sm">
                  Live Demo <ExternalLink size={12} />
                </a>
              )}
              {project.githubUrl && project.githubUrl !== '#' && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-secondary btn-sm">
                  Source Code <Github size={12} />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default ProjectModal;
