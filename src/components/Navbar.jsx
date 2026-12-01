import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import { Github, Linkedin, HackerRank } from './Icons';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function MobileMenuPortal({ isOpen, onClose, navLinks, activeSection, handleClick, toggleTheme, theme, profile, returnFocusRef }) {
  const closeRef = useRef(null);
  const drawerRef = useRef(null);

  // Modal behaviour: focus the close button on open, keep Tab inside the drawer,
  // Escape closes, and focus goes back to the menu button afterwards.
  useEffect(() => {
    if (!isOpen) return undefined;
    const returnTo = returnFocusRef?.current;
    closeRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') { onClose(); return; }
      const drawer = drawerRef.current;
      if (e.key !== 'Tab' || !drawer) return;
      const items = [...drawer.querySelectorAll(FOCUSABLE)];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (!drawer.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      returnTo?.focus({ preventScroll: true });
    };
  }, [isOpen, onClose, returnFocusRef]);

  const social = [
    profile.social?.github && { href: profile.social.github, label: 'GitHub', Icon: Github },
    profile.social?.linkedin && { href: profile.social.linkedin, label: 'LinkedIn', Icon: Linkedin },
    profile.social?.hackerrank && { href: profile.social.hackerrank, label: 'HackerRank', Icon: HackerRank },
  ].filter(Boolean);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(6,6,10,0.65)',
              zIndex: 10001,
              WebkitTapHighlightColor: 'transparent',
            }}
          />

          {/* Drawer */}
          <motion.div
            key="mobile-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32, mass: 0.9 }}
            ref={drawerRef}
            className="navbar__mobile-menu"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            style={{ zIndex: 10002 }}
          >
            {/* Header */}
            <div className="navbar__mobile-header">
              <span className="navbar__mobile-title">Menu</span>
              <button
                ref={closeRef}
                className="navbar__mobile-close"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <nav className="navbar__mobile-links">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={`navbar__mobile-link${activeSection === link.href.slice(1) ? ' navbar__mobile-link--active' : ''}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.045, duration: 0.3 }}
                  onClick={(e) => handleClick(e, link.href)}
                >
                  <span className="navbar__mobile-link-text">{link.label}</span>
                </motion.a>
              ))}
            </nav>

            {/* Resume + social links */}
            <div className="navbar__mobile-cta">
              {profile.resumeUrl && (
                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary navbar__mobile-resume">
                  <Download size={16} aria-hidden="true" /> Download Resume
                </a>
              )}
              {social.length > 0 && (
                <div className="navbar__mobile-social">
                  {social.map(({ href, label, Icon }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="btn btn-icon" aria-label={label}>
                      <Icon size={18} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="navbar__mobile-theme-toggle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.045 + 0.1, duration: 0.35 }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <><Moon size={16} /> Switch to Dark</>
              ) : (
                <><Sun size={16} /> Switch to Light</>
              )}
            </motion.button>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

function Navbar() {
  const { profile } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0, rootMargin: '-20% 0px -55% 0px' }
    );

    const sectionIds = navLinks.map((link) => link.href.slice(1));
    const observedElements = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        observedElements.push(el);
      }
    });

    return () => {
      observedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const closeMobileMenu = useCallback(() => {
    setMobileOpen(false);
    document.body.style.overflow = '';
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (mobileOpen) {
      closeMobileMenu();
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    } else {
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container navbar__container">
          {/* Logo */}
          <a href="#home" onClick={(e) => handleClick(e, '#home')} className="navbar__logo">
            <span className="navbar__logo-text">{profile.name || 'Dinindu Akalanka'}</span>
          </a>

          {/* Desktop Links */}
          <div className="navbar__links">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className={`navbar__link${activeSection === link.href.slice(1) ? ' navbar__link--active' : ''}`}
              >
                {activeSection === link.href.slice(1) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="navbar__link-indicator"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span style={{ position: 'relative', zIndex: 1 }}>{link.label}</span>
              </a>
            ))}
          </div>
          {/* Right Side Actions */}
          <div className="navbar__actions">
            {/* Theme Toggle (desktop) */}
            <button
              className="navbar__theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Mobile Hamburger */}
            <button
              ref={menuButtonRef}
              className="navbar__mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex' }}
                  >
                    <X size={22} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ display: 'flex' }}
                  >
                    <Menu size={22} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu rendered via portal directly to document.body */}
      <MobileMenuPortal
        isOpen={mobileOpen}
        onClose={closeMobileMenu}
        navLinks={navLinks}
        activeSection={activeSection}
        handleClick={handleClick}
        toggleTheme={toggleTheme}
        theme={theme}
        profile={profile}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}

export default Navbar;
