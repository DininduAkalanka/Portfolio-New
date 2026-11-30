import { ArrowUp } from 'lucide-react';
import { Github, Linkedin, HackerRank } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import './Footer.css';

const NAV_LINKS = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Services', 'Contact'];

function Footer() {
  const { profile } = usePortfolio();
  const name = profile.name || 'Dinindu Akalanka';

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const social = [
    profile.social?.github && { href: profile.social.github, label: 'GitHub', Icon: Github },
    profile.social?.linkedin && { href: profile.social.linkedin, label: 'LinkedIn', Icon: Linkedin },
    profile.social?.hackerrank && { href: profile.social.hackerrank, label: 'HackerRank', Icon: HackerRank },
  ].filter(Boolean);

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div>
            <p className="site-footer__name">{name}</p>
            <p className="site-footer__tagline">Full-stack developer &amp; AI engineer · {profile.location || 'Sri Lanka'}</p>
          </div>

          {social.length > 0 && (
            <ul className="site-footer__social" aria-label="Social profiles">
              {social.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-icon" aria-label={label}>
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={(e) => scrollTo(e, link.toLowerCase())}>
              {link}
            </a>
          ))}
        </nav>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {name}</span>
          <a href="#home" onClick={(e) => scrollTo(e, 'home')} className="site-footer__top-link">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
