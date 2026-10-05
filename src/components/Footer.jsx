import React from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../data/siteConfig';
import './Footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Programs', to: '/programs' },
  { label: 'Membership', to: '/membership' },
];

const moreLinks = [
  { label: 'Schemes', to: '/schemes' },
  { label: 'News & Updates', to: '/news' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__top">
        <div className="container">
          <div className="footer__grid">

            {/* Brand */}
            <div className="footer__brand">
              <Link to="/" aria-label="IMA Parippally Home">
                <img
                  src={siteConfig.logo}
                  alt="IMA Parippally"
                  className="footer__logo"
                  width="56"
                  height="56"
                  loading="lazy"
                />
              </Link>
              <div className="footer__brand-text">
                <span className="footer__brand-name">IMA Parippally</span>
                <span className="footer__brand-desc">Indian Medical Association</span>
                <span className="footer__brand-desc">Parippally Branch, Kerala</span>
              </div>
              <p className="footer__tagline">{siteConfig.tagline}</p>

              {/* Social */}
              <div className="footer__social" aria-label="Social media links">
                {siteConfig.social.instagram && (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-link"
                    aria-label="IMA Parippally on Instagram"
                    title="Instagram — IMA Parippally"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                )}
                {siteConfig.social.youtube && (
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer__social-link"
                    aria-label={`${siteConfig.social.youtubeLabel} — YouTube`}
                    title={`YouTube — ${siteConfig.social.youtubeLabel}`}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.97A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
                  </a>
                )}
              </div>

              {siteConfig.social.youtube && (
                <p className="footer__yt-note">
                  ↗ YouTube: {siteConfig.social.youtubeLabel}
                </p>
              )}
            </div>

            {/* Quick Links */}
            <nav className="footer__nav" aria-label="Quick links">
              <h3 className="footer__nav-title">Quick Links</h3>
              <ul className="footer__nav-list">
                {quickLinks.map(link => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer__nav-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="footer__nav" aria-label="More links">
              <h3 className="footer__nav-title">More</h3>
              <ul className="footer__nav-list">
                {moreLinks.map(link => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer__nav-link">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="footer__contact">
              <h3 className="footer__nav-title">Contact</h3>
              <div className="footer__contact-items">
                <a href={siteConfig.phoneLink} className="footer__contact-phone">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                  {siteConfig.phone}
                </a>
                {siteConfig.email && (
                  <a href={`mailto:${siteConfig.email}`} className="footer__contact-item">
                    {siteConfig.email}
                  </a>
                )}
                <div className="footer__join-cta">
                  <Link to="/membership" className="btn btn-gold btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                    Join IMA
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-inner">
            <p className="footer__copyright">
              © {year} Indian Medical Association Parippally Branch. All Rights Reserved.
            </p>
            <p className="footer__domain">
              <a href="https://imaparippally.org/" target="_blank" rel="noopener noreferrer">
                imaparippally.org
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
