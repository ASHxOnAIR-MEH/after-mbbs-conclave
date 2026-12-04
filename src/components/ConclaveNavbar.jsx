import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './ConclaveNavbar.css';

const navLinks = [
  { label: 'Home',     href: '#hero'     },
  { label: 'Pillars',  href: '#pillars'  },
  { label: 'Speakers', href: '#speakers' },
  { label: 'Agenda',   href: '#agenda'   },
  { label: 'Passes',   href: '#pricing'  },
  { label: 'Team',     href: '#team'     },
  { label: 'Hospex',   href: '#hospex'   },
  { label: 'FAQ',      href: '#faq'      },
];

export default function ConclaveNavbar({ setCurrentPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => {
    if (setCurrentPage) setCurrentPage('home');
    setOpen(false);
  };

  const openRegistrationWindow = () => {
    setOpen(false);
    if (setCurrentPage) setCurrentPage('register');
  };

  return (
    <>
      <nav className={`conclave-navbar ${scrolled ? 'conclave-navbar-scrolled' : ''}`}>
        <div className="conclave-nav-inner">

          {/* IMA Brand */}
          <a href="#hero" className="conclave-nav-logo" onClick={close} aria-label="IMA Parippally Home">
            <img
              src="/images/ima-logo.jpg"
              alt="IMA Logo"
              className="conclave-nav-logo-img"
              onError={(e) => { e.target.src = '/images/ima-logo.png'; }}
            />
            <div className="conclave-nav-logo-text">
              <div className="conclave-nav-logo-name">IMA PARIPPALLY</div>
              <div className="conclave-nav-logo-sub">AFTER MBBS CONCLAVE</div>
            </div>
          </a>

          {/* HOSPEX Partnership — desktop center */}
          <div className="conclave-nav-partnership desktop-partnership" aria-label="In partnership with HOSPEX Healthcare Expo">
            <span className="conclave-nav-partner-label">IN PARTNERSHIP</span>
            <img
              src="/images/hospex-logo.png"
              alt="HOSPEX Healthcare Expo"
              className="conclave-nav-hospex-logo"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          {/* Desktop nav links */}
          <ul className="conclave-nav-links">
            {navLinks.map(l => (
              <li key={l.label}>
                <a href={l.href} className="conclave-nav-link" onClick={close}>{l.label}</a>
              </li>
            ))}
          </ul>

          {/* Desktop Right CTAs */}
          <div className="conclave-nav-actions">
            <button
              type="button"
              onClick={openRegistrationWindow}
              className="conclave-nav-register-btn"
              title="Open Career After MBBS Registration Window"
            >
              <span>Registration Window</span>
              <ArrowRight size={13} strokeWidth={2.5} />
            </button>
            <Link to="/programs?tab=past" className="conclave-nav-parent-btn" title="Return to IMA Parippally Past Programs">
              <ArrowLeft size={13} strokeWidth={2.5} />
              <span>IMA Portal</span>
            </Link>
          </div>

          {/* Mobile: HOSPEX partnership block */}
          <div className="conclave-nav-partnership mobile-partnership" aria-label="In partnership with HOSPEX">
            <span className="conclave-nav-partner-label">IN PARTNERSHIP</span>
            <img
              src="/images/hospex-logo.png"
              alt="HOSPEX"
              className="conclave-nav-hospex-logo"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>

          {/* Hamburger */}
          <button
            className={`conclave-hamburger ${open ? 'open' : ''}`}
            onClick={() => setOpen(v => !v)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <span/><span/><span/>
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div className={`conclave-mobile-menu ${open ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Navigation menu">
        <button className="conclave-mobile-close" onClick={close} aria-label="Close menu">&times;</button>

        <div className="conclave-mobile-header">
          <button
            type="button"
            onClick={openRegistrationWindow}
            className="conclave-nav-register-btn mobile-register-btn"
          >
            <span>Open Registration Window</span>
            <ArrowRight size={14} strokeWidth={2.5} />
          </button>
        </div>

        {navLinks.map(l => (
          <a key={l.label} href={l.href}
             className="conclave-mobile-nav-link" onClick={close}>
            {l.label}
          </a>
        ))}

        <Link
          to="/programs?tab=past"
          className="conclave-mobile-portal-btn"
          onClick={close}
        >
          <ArrowLeft size={16} /> Return to Past Programs
        </Link>
      </div>
    </>
  );
}
