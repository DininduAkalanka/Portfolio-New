import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, ExternalLink, Maximize2 } from 'lucide-react';
import { Github } from './Icons';
import TechTag from './TechTag';
import ProjectMedia from './ProjectMedia';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible project details dialog.
 * - role="dialog" + aria-modal, labelled by the project title
 * - moves focus into the dialog, traps Tab, restores focus on close
 * - Escape / backdrop click close it; background scroll is locked
 */
function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const items = dialogRef.current.querySelectorAll(FOCUSABLE);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const hasLive = project.liveUrl && project.liveUrl !== '#';
  const hasSource = project.githubUrl && project.githubUrl !== '#';
  const titleId = `project-modal-title-${project.id}`;

  return createPortal(
    <motion.div
      className="pm-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="pm-dialog"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pm-header">
          <span className="pm-header__tags">
            <span className="pm-category">{project.category}</span>
            {project.status && <span className="status-pill">{project.status}</span>}
          </span>
          <button ref={closeRef} type="button" onClick={onClose} className="pm-close" aria-label="Close project details">
            <X size={18} />
          </button>
        </div>

        <div className="pm-scroll">
          <div className="pm-media-wrap">
            <ProjectMedia project={project} className="pm-media" eager />
            {/* Detailed images (e.g. architecture diagrams) can be opened at full resolution */}
            {project.imageFull && (
              <a
                href={project.imageFull}
                target="_blank"
                rel="noopener noreferrer"
                className="pm-media-expand"
              >
                <Maximize2 size={14} aria-hidden="true" />
                {project.imageFullLabel || 'View full size'}
              </a>
            )}
          </div>

          <div className="pm-content">
            <h2 id={titleId} className="pm-title">{project.title}</h2>

            <dl className="project-specs">
              <div className="project-spec-item">
                <dt className="project-spec-label">Role</dt>
                <dd className="project-spec-value">{project.role || 'Developer'}</dd>
              </div>
              <div className="project-spec-item">
                <dt className="project-spec-label">Team</dt>
                <dd className="project-spec-value">{project.team || 'Solo'}</dd>
              </div>
              <div className="project-spec-item">
                <dt className="project-spec-label">Duration</dt>
                <dd className="project-spec-value">{project.timeline || '—'}</dd>
              </div>
            </dl>

            {/* Blank lines in the description start a new paragraph */}
            {(project.description || project.shortDescription || '').split(/\n\s*\n/).map((para) => (
              <p key={para.slice(0, 32)} className="pm-description">{para}</p>
            ))}

            {project.tags?.length > 0 && (
              <>
                <h3 className="pm-subheading">Tech stack</h3>
                <ul className="tech-tags" aria-label="Technologies used">
                  {project.tags.map((tag) => <TechTag key={tag} label={tag} />)}
                </ul>
              </>
            )}

            {(hasLive || hasSource) && (
              <div className="pm-actions">
                {hasLive && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-primary">
                    Live Demo <ExternalLink size={14} aria-hidden="true" />
                  </a>
                )}
                {hasSource && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-portfolio-secondary">
                    Source Code <Github size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default ProjectModal;
