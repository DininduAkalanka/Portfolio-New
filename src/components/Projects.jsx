import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Github } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectModal from './ProjectModal';
import ProjectMedia from './ProjectMedia';
import TechTag from './TechTag';
import './Projects.css';

const INITIAL_VISIBLE = 4;
const MAX_CARD_TAGS = 6;

function ProjectCard({ project, number, onOpen, index }) {
  const hasLive = project.liveUrl && project.liveUrl !== '#';
  const hasSource = project.githubUrl && project.githubUrl !== '#';
  const tags = project.tags || [];
  const hiddenTagCount = Math.max(0, tags.length - MAX_CARD_TAGS);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.4, delay: Math.min(index, 3) * 0.05 }}
      className="project-card"
      onClick={() => onOpen(project)}
    >
      <div className="project-card__media">
        <ProjectMedia project={project} />
        <span className="project-card__badge">{project.category}</span>
      </div>

      <div className="project-card__body">
        <div className="project-card__topline">
          <span className="project-card__meta">
            <span className="project-card__number">#{String(number).padStart(2, '0')}</span>
            {project.status && <span className="status-pill">{project.status}</span>}
          </span>
          <button
            type="button"
            className="project-card__details"
            onClick={(e) => { e.stopPropagation(); onOpen(project); }}
            aria-label={`View details for ${project.title}`}
          >
            Details <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">{project.shortDescription || project.description}</p>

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

        {tags.length > 0 && (
          <ul className="tech-tags" aria-label="Technologies used">
            {tags.slice(0, MAX_CARD_TAGS).map((tag) => <TechTag key={tag} label={tag} />)}
            {hiddenTagCount > 0 && <li className="tech-tag tech-tag--more">+{hiddenTagCount}</li>}
          </ul>
        )}

        {(hasLive || hasSource) && (
          <div className="project-card__actions">
            {hasLive && (
              <a onClick={(e) => e.stopPropagation()} href={project.liveUrl}
                target="_blank" rel="noopener noreferrer"
                className="btn btn-portfolio-primary btn-sm">
                Live Demo <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
            {hasSource && (
              <a onClick={(e) => e.stopPropagation()} href={project.githubUrl}
                target="_blank" rel="noopener noreferrer"
                className="btn btn-portfolio-secondary btn-sm">
                Source <Github size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

function Projects() {
  const { projects } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );
  const filteredProjects = useMemo(
    () => (activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory)),
    [projects, activeCategory]
  );
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_VISIBLE);
  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="projects-header"
        >
          <div>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Work</span>
            <h2 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em' }}>
              Project Experience
            </h2>
          </div>

          <div className="filter-pills" role="group" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={activeCategory === cat}
                className={`filter-pill${activeCategory === cat ? ' filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="projects-list">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                // Number by position in the full list so it never changes with the filter
                number={projects.indexOf(project) + 1}
                index={index}
                onOpen={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length > INITIAL_VISIBLE && (
          <div className="projects-more">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="btn btn-secondary"
              aria-expanded={showAll}
            >
              {showAll ? 'Show fewer projects' : `Show ${filteredProjects.length - INITIAL_VISIBLE} more projects`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
