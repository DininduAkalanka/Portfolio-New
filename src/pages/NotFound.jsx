import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

function NotFound() {
  const handleGoHome = (e) => {
    e.preventDefault();
    window.location.href = '/';
  };

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-3xl)',
        background: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background orb */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '60vw', height: '60vw', maxWidth: '600px', maxHeight: '600px',
        background: 'var(--gradient-orb)', filter: 'blur(120px)',
        pointerEvents: 'none', opacity: 0.4,
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Big 404 */}
        <div
          className="gradient-text"
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(6rem, 20vw, 12rem)',
            fontWeight: 900,
            lineHeight: 0.9,
            letterSpacing: '-0.05em',
            marginBottom: 'var(--space-xl)',
          }}
        >
          404
        </div>

        <h1 style={{
          fontSize: 'var(--text-2xl)',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          marginBottom: 'var(--space-md)',
          color: 'var(--text-primary)',
        }}>
          Page Not Found
        </h1>

        <p style={{
          fontSize: 'var(--text-base)',
          color: 'var(--text-secondary)',
          maxWidth: '380px',
          lineHeight: 1.7,
          marginBottom: 'var(--space-3xl)',
        }}>
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>

        <a
          href="/"
          onClick={handleGoHome}
          className="btn btn-primary btn-lg"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={18} />
          Back to Portfolio
        </a>

        {/* Mono label */}
        <p style={{
          marginTop: 'var(--space-3xl)',
          fontSize: '11px',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-tertiary)',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>
          dininduakalanka.github.io
        </p>
      </motion.div>
    </section>
  );
}

export default NotFound;
