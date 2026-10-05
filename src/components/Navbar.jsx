import React, { useState, useEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import siteConfig from '../data/siteConfig';
import './Navbar.css';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Programs', to: '/programs' },
  { label: 'Membership', to: '/membership' },
  { label: 'Schemes', to: '/schemes' },
  { label: 'News', to: '/news' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Track scroll for header shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const toggleMenu = useCallback(() => setMenuOpen(prev => !prev), []);

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="banner">
        <div className="navbar__inner">
          {/* Brand */}
          <Link to="/" className="navbar__brand" aria-label="IMA Parippally — Home">
            <img
              src={siteConfig.logo}
              alt="IMA Parippally Official Logo"
              className="navbar__logo"
              width="44"
              height="44"
            />
            <div className="navbar__brand-text">
              <span className="navbar__brand-name">IMA Parippally</span>
              <span className="navbar__brand-sub">Parippally Branch, Kerala</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="navbar__nav" aria-label="Main navigation">
            <ul className="navbar__list" role="list">
              {navLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`navbar__link ${isActive(link.to) ? 'navbar__link--active' : ''}`}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA */}
          <div className="navbar__actions">
            <Link to="/membership" className="btn btn-primary btn-sm navbar__cta">
              Join IMA
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="navbar__hamburger-bar" />
            <span className="navbar__hamburger-bar" />
            <span className="navbar__hamburger-bar" />
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-menu"
          className={`navbar__drawer ${menuOpen ? 'navbar__drawer--open' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <nav aria-label="Mobile navigation">
            <ul className="navbar__drawer-list" role="list">
              {navLinks.map((link, i) => (
                <li key={link.to} style={{ animationDelay: menuOpen ? `${i * 0.05}s` : '0s' }}>
                  <Link
                    to={link.to}
                    className={`navbar__drawer-link ${isActive(link.to) ? 'navbar__drawer-link--active' : ''}`}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="navbar__drawer-cta">
            <Link to="/membership" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
              Join IMA
            </Link>
            <a
              href={siteConfig.phoneLink}
              className="navbar__drawer-phone"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
              {siteConfig.phone}
            </a>
          </div>
        </div>

        {/* Overlay */}
        {menuOpen && (
          <div
            className="navbar__overlay"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </header>
    </>
  );
}
