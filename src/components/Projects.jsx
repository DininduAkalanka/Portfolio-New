import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Brain, Smartphone, Database, Zap, FlaskConical, Network, ShoppingCart, Briefcase, CloudSun, Boxes, LayoutTemplate, Braces, Ship } from 'lucide-react';
import { Github } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectModal from './ProjectModal';
import { getSkillIcon } from './SkillIcons';

// Category color mapping for gradient placeholders
const categoryColors = {
  'AI/ML': ['#4338ca', '#0d9488'],
  'Web': ['#0d9488', '#be185d'],
  'Mobile': ['#be185d', '#c2410c'],
  'Desktop': ['#7c3aed', '#2563eb'],
  'default': ['#4338ca', '#be185d'],
};

// Custom premium specification specs for each project
const projectSpecs = {
  'CrisisFlow — AI-Powered Disaster Response Platform': {
    role: 'Lead Architect',
    team: '3 Engineers',
    timeline: '3 Months'
  },
  'UniMatePro — AI-Powered University Companion': {
    role: 'Mobile Developer',
    team: '2 Members',
    timeline: '2 Months'
  },
  'SeqSync — Sequence Alignment Visualizer': {
    role: 'Full Stack Dev',
    team: 'Solo Project',
    timeline: '2 Weeks'
  },
  'CeylonTour.com — Tourism Management Platform': {
    role: 'Backend Dev',
    team: 'Solo Project',
    timeline: '1 Month'
  },
  'Smart Textile Business Management & E-Commerce': {
    role: 'Consultant',
    team: '4 Members',
    timeline: '4 Months'
  },
  'To-Do List Application': {
    role: 'Frontend Dev',
    team: 'Solo Dev',
    timeline: '1 Week'
  },
  'Weather Application': {
    role: 'Frontend Dev',
    team: 'Solo Dev',
    timeline: '3 Days'
  },
  'Bank Account ATM System': {
    role: 'Developer',
    team: 'Solo Dev',
    timeline: '1 Week'
  }
};

function getTagIcon(tag) {
  const t = tag.toLowerCase();
  if (t.includes('react native')) return getSkillIcon('react');
  if (t.includes('react')) return getSkillIcon('react');
  if (t.includes('python')) return getSkillIcon('python');
  if (t.includes('node')) return getSkillIcon('nodejs');
  if (t.includes('javascript') || t === 'js') return getSkillIcon('javascript');
  if (t.includes('html')) return getSkillIcon('html5');
  if (t.includes('css')) return getSkillIcon('css3');
  if (t.includes('php')) return getSkillIcon('php');
  if (t.includes('mysql')) return getSkillIcon('mysql');
  if (t.includes('mongodb')) return getSkillIcon('mongodb');
  if (t.includes('firebase')) return getSkillIcon('firebase');
  if (t.includes('java') && !t.includes('javascript')) return getSkillIcon('java');
  if (t.includes('dart')) return getSkillIcon('dart');
  if (t.includes('tensorflow') && !t.includes('lite')) return getSkillIcon('tensorflow');
  if (t.includes('tensorflow lite') || t.includes('tflite')) return getSkillIcon('tensorflowlite');
  if (t.includes('gemini')) return getSkillIcon('gemini');
  if (t.includes('flutter')) return getSkillIcon('flutter');
  if (t.includes('vite')) return getSkillIcon('vite');
  if (t.includes('bootstrap')) return getSkillIcon('bootstrap');
  if (t.includes('tailwind')) return getSkillIcon('tailwindcss');
  if (t.includes('git') && !t.includes('github')) return getSkillIcon('git');
  if (t.includes('github')) return getSkillIcon('github');
  if (t.includes('figma')) return getSkillIcon('figma');
  if (t.includes('next')) return getSkillIcon('nextjs');
  if (t.includes('redux')) return getSkillIcon('redux');
  if (t.includes('c/c++') || t === 'c') return getSkillIcon('c');
  if (t.includes('express')) return getSkillIcon('expressjs');
  
  // Production-grade conceptual icons via Lucide React
  if (t.includes('fastapi')) return <Zap size={14} color="#059669" />;
  if (t.includes('docker')) return <Ship size={14} color="#0ea5e9" />;
  if (t.includes('postgresql') || t.includes('sql')) return <Database size={14} color="#336791" />;
  if (t.includes('machine learning') || t.includes('ai') || t.includes('llama') || t.includes('deep learning') || t.includes('nlp') || t.includes('predictive')) return <Brain size={14} color="#8b5cf6" />;
  if (t.includes('mobile')) return <Smartphone size={14} color="#f43f5e" />;
  if (t.includes('bioinformatics')) return <FlaskConical size={14} color="#14b8a6" />;
  if (t.includes('algorithm')) return <Network size={14} color="#f59e0b" />;
  if (t.includes('commerce')) return <ShoppingCart size={14} color="#ec4899" />;
  if (t.includes('business')) return <Briefcase size={14} color="#64748b" />;
  if (t.includes('weather')) return <CloudSun size={14} color="#eab308" />;
  if (t.includes('oop')) return <Boxes size={14} color="#ef4444" />;
  if (t.includes('ui/ux') || t.includes('design')) return <LayoutTemplate size={14} color="#d946ef" />;
  if (t.includes('api')) return <Braces size={14} color="#06b6d4" />;
  
  return null;
}

function Projects() {
  const { projects } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 4);

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-secondary)' }}>
      {/* Section Number */}
      <div className="section-number" style={{ top: '5%', left: '3%' }}>04</div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
            flexWrap: 'wrap', gap: 'var(--space-xl)',
            marginBottom: 'var(--space-3xl)',
          }}
        >
          <div>
            <span className="text-eyebrow" style={{ display: 'block', marginBottom: 'var(--space-md)' }}>Work</span>
            <h2 style={{ fontSize: 'var(--text-4xl)', fontWeight: 700, letterSpacing: '-0.02em' }}>
              Project Experience
            </h2>
          </div>

          {/* Segmented Control Filter */}
          <div className="project-filters" style={{
            display: 'flex', flexWrap: 'wrap', gap: '4px',
            background: 'var(--bg-glass)', border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)', padding: '6px', backdropFilter: 'blur(10px)',
          }}>
            {categories.map((cat, i) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '8px 18px',
                  fontSize: '12px',
                  fontWeight: 500,
                  fontFamily: 'var(--font-body)',
                  cursor: 'pointer',
                  background: activeCategory === cat ? 'var(--accent-primary)' : 'transparent',
                  color: activeCategory === cat ? '#fff' : 'var(--text-tertiary)',
                  border: 'none',
                  borderRadius: 'var(--radius-full)',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  flexShrink: 0,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout style={{ display: 'grid', gap: '16px' }}>
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project, index) => {
              const colors = categoryColors[project.category] || categoryColors.default;
              const projectNum = String(index + 1).padStart(2, '0');
              const specs = projectSpecs[project.title] || { role: 'Developer', team: 'Solo Dev', timeline: 'Continuous' };

              return (
                <motion.div
                  layout
                  key={project.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  onClick={() => setSelectedProject(project)}
                  className="project-card project-card--featured"
                >
                  {/* Image / Gradient Placeholder */}
                  <div style={{
                    height: '320px',
                    position: 'relative',
                    overflow: 'hidden',
                    background: project.title.includes('SeqSync') 
                      ? '#f4ece5' // Matches the iPad mockup background
                      : (project.image
                          ? 'var(--bg-tertiary)'
                          : `linear-gradient(135deg, ${colors[0]}15, ${colors[1]}10)`),
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {project.image ? (
                      <img
                        src={project.image} alt={project.title}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: '100%', height: '100%', 
                          objectFit: project.title.includes('SeqSync') ? 'contain' : 'cover',
                          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.04)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      />
                    ) : (
                      <span style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(4rem, 8vw, 6rem)',
                        fontWeight: 900,
                        opacity: 0.06,
                        letterSpacing: '-0.04em',
                        color: 'var(--text-primary)',
                      }}>
                        {projectNum}
                      </span>
                    )}

                    {/* Category badge */}
                    <span style={{
                      position: 'absolute', top: '14px', left: '14px',
                      fontSize: '10px', fontWeight: 500,
                      fontFamily: 'var(--font-mono)',
                      letterSpacing: '1px', textTransform: 'uppercase',
                      padding: '4px 10px', borderRadius: 'var(--radius-full)',
                      background: 'var(--bg-glass-strong)', backdropFilter: 'blur(8px)',
                      border: '1px solid var(--card-border)',
                      color: 'var(--text-secondary)',
                    }}>
                      {project.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div style={{
                    padding: '28px 32px',
                    display: 'flex', flexDirection: 'column',
                    justifyContent: 'center',
                  }}>
                    <div style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      marginBottom: '12px',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '12px', color: 'var(--text-tertiary)',
                        letterSpacing: '1px', fontWeight: 500
                      }}>
                        #{projectNum}
                      </span>
                      <ArrowUpRight size={18} style={{ color: 'var(--text-tertiary)' }} />
                    </div>

                    <h3 style={{
                      fontSize: 'var(--text-2xl)',
                      fontWeight: 700, marginBottom: '12px', letterSpacing: '-0.01em',
                      lineHeight: 1.2
                    }}>
                      {project.title}
                    </h3>

                    <p style={{
                      fontSize: '15px', color: 'var(--text-secondary)',
                      lineHeight: 1.7, marginBottom: '20px',
                      display: '-webkit-box', WebkitLineClamp: 4,
                      WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}>
                      {project.shortDescription || project.description}
                    </p>

                    {/* Specifications */}
                    <div className="project-specs">
                      <div className="project-spec-item">
                        <span className="project-spec-label">Role</span>
                        <span className="project-spec-value">{specs.role}</span>
                      </div>
                      <div className="project-spec-item">
                        <span className="project-spec-label">Team</span>
                        <span className="project-spec-value">{specs.team}</span>
                      </div>
                      <div className="project-spec-item">
                        <span className="project-spec-label">Duration</span>
                        <span className="project-spec-value">{specs.timeline}</span>
                      </div>
                    </div>

                    {/* Tags */}
                    {project.tags && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                        {project.tags.slice(0, 6).map((tag, idx) => {
                          const icon = getTagIcon(tag);
                          return (
                            <span key={idx} style={{
                              display: 'inline-flex', alignItems: 'center', gap: '6px',
                              fontSize: '12px', color: 'var(--text-secondary)',
                              fontFamily: 'var(--font-mono)',
                              padding: '4px 12px', borderRadius: 'var(--radius-full)',
                              background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)',
                            }}>
                              {icon && <span style={{ display: 'flex', fontSize: '14px' }}>{icon}</span>}
                              {tag}
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {/* Actions */}
                    <div style={{
                      display: 'flex', gap: '12px', marginTop: 'auto',
                      paddingTop: '20px', borderTop: '1px solid var(--border-color)',
                    }}>
                      {project.liveUrl && project.liveUrl !== '#' && (
                        <a onClick={(e) => e.stopPropagation()} href={project.liveUrl}
                          target="_blank" rel="noopener noreferrer"
                          className="btn btn-portfolio-primary btn-sm">
                          Live Demo <ExternalLink size={14} />
                        </a>
                      )}
                      {project.githubUrl && project.githubUrl !== '#' && (
                        <a onClick={(e) => e.stopPropagation()} href={project.githubUrl}
                          target="_blank" rel="noopener noreferrer"
                          className="btn btn-portfolio-secondary btn-sm">
                          Source <Github size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Show More Button */}
        {filteredProjects.length > 4 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ display: 'flex', justifyContent: 'center', marginTop: '32px' }}
          >
            <button
              onClick={() => setShowAll(!showAll)}
              className="btn btn-portfolio-secondary"
              style={{
                padding: '12px 32px',
                fontSize: '14px',
                fontWeight: 600,
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--card-border)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--bg-glass-strong)';
                e.currentTarget.style.borderColor = 'var(--text-tertiary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--bg-tertiary)';
                e.currentTarget.style.borderColor = 'var(--card-border)';
              }}
            >
              {showAll ? 'Show Less Projects' : `Show ${filteredProjects.length - 4} More Projects`}
            </button>
          </motion.div>
        )}

        <AnimatePresence>
          {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default Projects;
