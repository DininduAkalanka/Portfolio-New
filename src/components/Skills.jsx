import { useState, useRef, useMemo, memo } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { usePortfolio } from '../context/PortfolioContext';
import { getSkillIcon } from './SkillIcons';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Code2, LayoutTemplate, Server, Brain, Cloud, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const categoryIcons = {
  'Languages': <Code2 size={24} />,
  'Frontend & Mobile': <LayoutTemplate size={24} />,
  'Backend & Data': <Server size={24} />,
  'AI & Machine Learning': <Brain size={24} />,
  'Cloud & DevOps': <Cloud size={24} />,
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

const BentoCard = memo(function BentoCard({ category, skills, index, className, animateIn = true }) {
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
      initial={animateIn ? { opacity: 0, y: 20 } : false}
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

/**
 * Phones and small tablets: one category per card, swiped sideways.
 * Arrows and dots sit above the cards so they stay put whatever each card's height.
 */
function SkillsCarousel({ categories, groupedSkills }) {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);
  const last = categories.length - 1;

  return (
    <div className="skills-carousel" role="region" aria-roledescription="carousel" aria-label="Skills by category">
      <div className="carousel-controls skills-carousel__controls">
        <button
          type="button"
          className="carousel-btn"
          onClick={() => swiper?.slidePrev()}
          disabled={active === 0}
          aria-label="Previous category"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="skills-swiper-pagination carousel-pagination" />
        <button
          type="button"
          className="carousel-btn"
          onClick={() => swiper?.slideNext()}
          disabled={active === last}
          aria-label="Next category"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <Swiper
        className="skills-swiper"
        modules={[A11y, Keyboard, Pagination]}
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.activeIndex)}
        slidesPerView={1.08}
        spaceBetween={14}
        autoHeight
        grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ el: '.skills-swiper-pagination', clickable: true }}
        a11y={{
          enabled: true,
          paginationBulletMessage: 'Show skill category {{index}}',
          slideLabelMessage: '{{index}} of {{slidesLength}}',
        }}
        breakpoints={{ 560: { slidesPerView: 1.5 } }}
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat}>
            <BentoCard category={cat} skills={groupedSkills[cat]} index={0} animateIn={false} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

function Skills() {
  const { skills } = usePortfolio();
  const isMobile = useMediaQuery('(max-width: 768px)');

  // Group skills by category — memoized to avoid recalculating on every render
  const groupedSkills = useMemo(() => skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {}), [skills]);

  const categories = Object.keys(groupedSkills);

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
              The tools I've used in real projects and can talk through in detail.
            </p>
          </motion.div>

          {/* ── Bento Grid / Filtered List ─── */}
          <div className="bento-container" style={{ marginTop: isMobile ? '0' : 'var(--space-xl)', width: '100%' }}>
            {isMobile ? (
              categories.length > 0 && <SkillsCarousel categories={categories} groupedSkills={groupedSkills} />
            ) : (
              // Desktop Grid View
              <>
                {categories.map((cat, index) => {
                  // 12-column bento layout
                  const bentoSpans = {
                    'Languages': 'bento-span-5',
                    'Frontend & Mobile': 'bento-span-7',
                    'Backend & Data': 'bento-span-5',
                    'AI & Machine Learning': 'bento-span-7',
                    'Cloud & DevOps': 'bento-span-12',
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

        </motion.div>
      </div>
    </section>
  );
}

export default Skills;
