import { useState } from 'react';
import { Brain, Globe, Monitor, Smartphone } from 'lucide-react';

const categoryIcon = {
  'AI/ML': Brain,
  Web: Globe,
  Mobile: Smartphone,
  Desktop: Monitor,
};

/**
 * Project screenshot with per-project presentation set in the content data:
 *   imageFit: 'cover' (default, real UI screenshots) | 'contain' (marketing
 *             composites that must never be cropped)
 *   imageBg:  backdrop colour shown around a 'contain' image
 * Falls back to a neutral category placeholder when there is no image or it
 * fails to load.
 */
function ProjectMedia({ project, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  const showImage = project.image && !failed;
  const Icon = categoryIcon[project.category] || Globe;
  const fit = project.imageFit === 'contain' ? 'contain' : 'cover';

  return (
    <div
      className={`project-media project-media--${showImage ? fit : 'placeholder'} ${className}`}
      style={showImage && project.imageBg ? { background: project.imageBg } : undefined}
    >
      {showImage ? (
        <img
          src={project.image}
          alt={`Screenshot of ${project.title}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <Icon size={44} strokeWidth={1.25} aria-hidden="true" className="project-media__icon" />
      )}
    </div>
  );
}

export default ProjectMedia;
