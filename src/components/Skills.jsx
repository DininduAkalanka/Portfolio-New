import { useState, useRef, useEffect, useMemo, memo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { getSkillIcon } from './SkillIcons';
import { Code2, LayoutTemplate, Server, Brain, Cpu, Wrench, CheckCircle } from 'lucide-react';

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]); // Fix: removed 'matches' from deps to prevent infinite re-render loop
  return matches;
}

const categoryIcons = {
  'Languages': <Code2 size={24} />,
  'Frontend': <LayoutTemplate size={24} />,
  'Backend': <Server size={24} />,
  'AI & ML': <Brain size={24} />,
  'Deep Learning': <Cpu size={24} />,
  'DevOps & Tools': <Wrench size={24} />,
  'default': <CheckCircle size={24} />
};

const SkillChip = memo(function SkillChip({ skill }) {
  const svgIcon = getSkillIcon(skill.iconKey);

  return (
    <div className="skill-chip">
      {svgIcon && (
        <span className="skill-chip__icon">
          {svgIcon}
        </span>
      )}
      <span>{skill.name}</span>
    </div>
  );
});

const BentoCard = memo(function BentoCard({ category, skills, index, className }) {
  const icon = categoryIcons[category] || categoryIcons['default'];

  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useTransform(mouseY, [0, 1], [4, -4]);
  const rotateY = useTransform(mouseX, [0, 1], [-4, 4]);

  const handleMouse = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      className={`bento-card ${className || ''}`}
      style={{ perspective: '1000px', height: '100%' }}
    >
      <motion.div
        className="bento-card__inner"
        style={{
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <div className={`bento-card__glow ${hovered ? 'active' : ''}`} />
        <div className="bento-card__header">
          <div className="bento-card__icon">{icon}</div>
          <h3 className="bento-card__title">{category}</h3>
        </div>
        <div className="skill-chips">
          {skills.map((skill) => (
            <SkillChip key={skill.id || skill.name} skill={skill} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
})

function Skills() {
  const { skills, projects } = usePortfolio();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [activeCategory, setActiveCategory] = useState('');

  // Group skills by category — memoized to avoid recalculating on every render
  const groupedSkills = useMemo(() => skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {}), [skills]);

  const categories = Object.keys(groupedSkills);

  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0]);
    }
  }, [categories, activeCategory]);

  return (
    <section id="skills" className="section section--dot-pattern">
      {/* Section Number Watermark */}


      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}>

          {/* ── Header ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="skills-header"
            style={{ marginBottom: 'var(--space-2xl)' }}
          >
            <div>
              <span className="text-eyebrow">Expertise</span>
              <h2 className="skills-header__title">
                Skills & Technologies
              </h2>
            </div>

            <p className="skills-header__subtitle" style={{ marginTop: 'var(--space-md)' }}>
              Technologies I work with daily to build modern, scalable solutions.
            </p>
          </motion.div>

          {/* ── Mobile Category Selector ─── */}
          {isMobile && categories.length > 0 && (
            <div className="project-filters" style={{
              display: 'flex', flexWrap: 'nowrap', gap: '4px',
              background: 'var(--bg-glass)', border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-xl)', padding: '6px', backdropFilter: 'blur(10px)',
              marginBottom: 'var(--space-xl)', overflowX: 'auto',
              WebkitOverflowScrolling: 'touch', width: '100%',
              msOverflowStyle: 'none', scrollbarWidth: 'none',
            }}>
              {categories.map((cat) => (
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
          )}

          {/* ── Bento Grid / Filtered List ─── */}
          <div className="bento-container" style={{ marginTop: isMobile ? '0' : 'var(--space-xl)', width: '100%' }}>
            {isMobile ? (
              <AnimatePresence mode="wait">
                {activeCategory && groupedSkills[activeCategory] && (
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    style={{ width: '100%' }}
                  >
                    <BentoCard
                      category={activeCategory}
                      skills={groupedSkills[activeCategory]}
                      index={0}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            ) : (
              // Desktop Grid View
              <>
                {categories.map((cat, index) => {
                  const bentoSpans = {
                    'Languages': 'bento-span-5',
                    'Frontend': 'bento-span-7',
                    'Backend': 'bento-span-7',
                    'AI & ML': 'bento-span-5',
                    'DevOps & Tools': 'bento-span-12'
                  };
                  return (
                    <BentoCard
                      key={cat}
                      category={cat}
                      skills={groupedSkills[cat]}
                      index={index}
                      className={bentoSpans[cat] || 'bento-span-6'}
                    />
                  );
                })}
              </>
            )}
          </div>

          {/* ── Summary Stats Bar ─── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="skills-stats"
            style={{ marginTop: 'var(--space-3xl)' }}
          >
            {[
              { label: 'Total Technologies', value: skills.length, suffix: '+' },
              { label: 'Core Categories', value: categories.length },
              { label: 'Projects Built', value: projects.length, suffix: '+' },
            ].map((stat, i) => (
              <div key={i} className="skills-stat">
                <span className="skills-stat__value">
                  {stat.value}{stat.suffix || ''}
                </span>
                <span className="skills-stat__label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
