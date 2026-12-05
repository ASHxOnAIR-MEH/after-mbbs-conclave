import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../data/siteConfig';
import './Footer.css';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/schemes', label: 'Schemes' },
  { to: '/programs', label: 'Programmes' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/quick-links', label: 'Quick Links' },
];

const moreLinks = [
  { to: '/job-portal', label: 'Job Portal' },
  { to: '/leadership', label: 'Leadership' },
  { to: '/membership', label: 'Membership' },
  { to: '/news', label: 'News & Updates' },
  { to: '/resources', label: 'Resources' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const [anonMessage, setAnonMessage] = useState('');

  const whatsappHref = anonMessage.trim()
    ? `${siteConfig.whatsappLink}?text=${encodeURIComponent(
        `[Anonymous Message to IMA Parippally]\n${anonMessage.trim()}`
      )}`
    : `${siteConfig.whatsappLink}?text=${encodeURIComponent(
        '[Anonymous Message to IMA Parippally] '
      )}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__anon-banner">
          <div className="footer__anon-info">
            <span className="footer__anon-badge">Confidential Channel</span>
            <h2 className="footer__anon-title">Talk to IMA Parippally Anonymously</h2>
            <p className="footer__anon-desc">
              A no-identity-revealed communication — any message to{' '}
              <strong>8281980653 WhatsApp</strong>.
            </p>
          </div>
          <div className="footer__anon-form">
            <label htmlFor="footer-anon-input" className="sr-only">
              Type an anonymous message for IMA Parippally
            </label>
            <textarea
              id="footer-anon-input"
              className="footer__anon-input"
              rows={2}
              placeholder="Write your message here (optional) — opens WhatsApp to 8281980653..."
              value={anonMessage}
              onChange={(e) => setAnonMessage(e.target.value)}
            />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary footer__anon-btn"
            >
              Send Anonymously via WhatsApp ↗
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo-row">
              <img
                src={siteConfig.logo}
                alt="IMA Parippally Logo"
                className="footer__logo"
              />
              <div>
                <div className="footer__brand-name">{siteConfig.shortName}</div>
                <div className="footer__brand-sub">{siteConfig.branchFull}</div>
              </div>
            </div>
            <p className="footer__tagline">
              Official branch of the Indian Medical Association serving medical professionals and the community in Parippally, Kollam District, Kerala.
            </p>
            <div className="footer__social" aria-label="Official Social Channels">
              <a
                href={`mailto:${siteConfig.email}`}
                className="footer__social-link"
                aria-label="IMA Parippally Email"
                title={siteConfig.email}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="IMA Parippally on Instagram"
                title="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="IMA Parippally on Facebook"
                title="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="IMA Kerala on YouTube"
                title="YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Navigation</h3>
            <ul className="footer__nav-list">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer__nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Explore</h3>
            <ul className="footer__nav-list">
              {moreLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer__nav-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__col-title">Contact</h3>
            <div className="footer__contact-items">
              <a href={siteConfig.phoneLink} className="footer__contact-phone">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z" />
                </svg>
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="footer__contact-item">
                {siteConfig.email}
              </a>
              <span className="footer__contact-item">{siteConfig.address}</span>
              <div className="footer__join-cta">
                <Link to="/membership" className="btn btn-primary btn-sm">
                  Join IMA Parippally
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-inner">
            <p className="footer__copyright">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="footer__legal-links">
              <a
                href={siteConfig.keralaState.privacyPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>
              <a
                href={siteConfig.keralaState.termsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms &amp; Conditions
              </a>
              <a
                href={siteConfig.keralaState.refundPolicyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Refund Policy
              </a>
            </div>
            <div className="footer__domain">
              <a href={siteConfig.domainUrl} target="_blank" rel="noopener noreferrer">
                {siteConfig.domain}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
