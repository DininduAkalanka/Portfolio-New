import { Github, Linkedin, Twitter } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';

function Footer() {
  const { profile } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Services', 'Contact'];

  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      background: 'var(--bg-primary)',
      padding: 'var(--space-4xl) 0 var(--space-2xl)',
    }}>
      <div className="container">
        {/* Large Name — Display Element */}
        <div style={{
          marginBottom: 'var(--space-3xl)',
          paddingBottom: 'var(--space-2xl)',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <span style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            fontWeight: 900,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            background: 'var(--gradient-text)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {profile.name || 'Dinindu Akalanka'}
          </span>
          <span style={{
            display: 'inline-block',
            width: '8px', height: '8px',
            borderRadius: '50%',
            background: 'var(--accent-primary-light)',
            marginLeft: '2px',
            verticalAlign: 'super',
          }} />
        </div>

        {/* Middle Row — Links + Socials */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 'var(--space-xl)',
          marginBottom: 'var(--space-2xl)',
          paddingBottom: 'var(--space-2xl)',
          borderBottom: '1px solid var(--border-color)',
        }}>
          {/* Nav Links — Single row with separators */}
          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '0', alignItems: 'center' }}>
            {navLinks.map((link, i) => (
              <span key={link} style={{ display: 'inline-flex', alignItems: 'center' }}>
                <a
                  href={`#${link.toLowerCase()}`}
                  style={{
                    fontSize: '13px', color: 'var(--text-tertiary)',
                    textDecoration: 'none', transition: 'color 0.2s ease',
                    padding: '4px 0',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-tertiary)'}
                >
                  {link}
                </a>
                {i < navLinks.length - 1 && (
                  <span style={{
                    margin: '0 14px', width: '3px', height: '3px',
                    borderRadius: '50%', background: 'var(--border-color)',
                    display: 'inline-block',
                  }} />
                )}
              </span>
            ))}
          </nav>

          {/* Socials */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {profile.social?.github && (
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer"
                className="btn btn-secondary btn-icon"
                style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                aria-label="GitHub">
                <Github size={14} />
              </a>
            )}
            {profile.social?.linkedin && (
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer"
                className="btn btn-secondary btn-icon"
                style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                aria-label="LinkedIn">
                <Linkedin size={14} />
              </a>
            )}
            {profile.social?.twitter && (
              <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer"
                className="btn btn-secondary btn-icon"
                style={{ width: '32px', height: '32px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}
                aria-label="Twitter">
                <Twitter size={14} />
              </a>
            )}
          </div>
        </div>

        {/* Bottom Row — Copyright + Back to Top */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 'var(--space-md)',
        }}>
          <span style={{
            fontSize: '12px', color: 'var(--text-tertiary)',
            fontFamily: 'var(--font-mono)',
          }}>
            © {new Date().getFullYear()} {profile.name || 'Dinindu Akalanka'}. Designed & Built with care.
          </span>

          <button
            onClick={scrollToTop}
            style={{
              fontSize: '12px', color: 'var(--text-tertiary)',
              fontFamily: 'var(--font-mono)',
              background: 'transparent', border: 'none',
              cursor: 'pointer', padding: '4px 0',
              textDecoration: 'underline', textUnderlineOffset: '3px',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-tertiary)'}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
