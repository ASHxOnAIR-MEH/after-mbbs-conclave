import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../utils/usePageMeta';
import {
  FileText,
  PlayCircle,
  Video,
  Calendar,
  ExternalLink,
  CheckCircle2,
  ArrowLeft,
  Clock,
  Globe,
} from 'lucide-react';
import './LinkedInForDoctorsPage.css';

const GOOGLE_FORM_URL = 'https://forms.gle/dKouuXcN2HS5cJKTA';

// Midnight at the start of 11 December 2026 in India Standard Time (Asia/Kolkata, UTC+05:30).
// Early-bird fees apply through the entirety of 10 December 2026 IST, inclusive.
const STANDARD_FEE_START_IST_MS = Date.parse('2026-12-11T00:00:00+05:30');

function checkIsEarlyBirdIST() {
  return Date.now() < STANDARD_FEE_START_IST_MS;
}

const DELIVERABLES = [
  {
    icon: FileText,
    count: '5',
    label: 'PDF modules',
    detail: 'Structured written guides you can reference anytime',
  },
  {
    icon: PlayCircle,
    count: '5',
    label: 'recorded sessions',
    detail: 'Step-by-step walkthroughs to watch at your own pace',
  },
  {
    icon: Video,
    count: '1',
    label: 'live masterclass',
    detail: 'Interactive live session (schedule shared separately with participants)',
  },
];

const FIVE_MODULES = [
  { number: '01', title: 'Choose a career goal' },
  { number: '02', title: 'Build a credible profile' },
  { number: '03', title: 'Build a medical network' },
  { number: '04', title: 'Find medical roles in Kerala' },
  { number: '05', title: 'Prepare a targeted application' },
];

const FEE_ROWS = [
  { category: 'Medical students', earlyBird: '₹300', standard: '₹350' },
  { category: 'IMA members', earlyBird: '₹399', standard: '₹449' },
  { category: 'Non-IMA doctors', earlyBird: '₹499', standard: '₹549' },
];

export default function LinkedInForDoctorsPage() {
  const [isEarlyBird, setIsEarlyBird] = useState(checkIsEarlyBirdIST);

  usePageMeta({
    title: 'LinkedIn for Doctors | IMA Parippally',
    description:
      'LinkedIn profile optimisation and job hunting for doctors and medical students. Organised by IMA Parippally. Programme starts 10 December 2026.',
    canonicalPath: '/programs/linkedin-for-doctors',
  });

  // Automatically switch highlight & remove early-bird badge at 00:00 IST on 11 Dec 2026
  useEffect(() => {
    const updatePricingState = () => {
      setIsEarlyBird(checkIsEarlyBirdIST());
    };
    updatePricingState();

    const msUntilSwitch = STANDARD_FEE_START_IST_MS - Date.now();
    let timeoutId;
    if (msUntilSwitch > 0 && msUntilSwitch < 2147483647) {
      timeoutId = window.setTimeout(updatePricingState, msUntilSwitch + 50);
    }
    const intervalId = window.setInterval(updatePricingState, 30000);

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <main id="main-content" className="lfd-page">

      {/* ── Breadcrumb ───────────────────────────────────────── */}
      <nav className="lfd-breadcrumb-bar" aria-label="Breadcrumb">
        <div className="container lfd-breadcrumb-inner">
          <ol className="lfd-breadcrumb" role="list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link to="/programs?tab=upcoming">Programs</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">LinkedIn for Doctors</li>
          </ol>
          <Link to="/programs?tab=upcoming" className="lfd-back-link">
            <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>Back to Programs</span>
          </Link>
        </div>
      </nav>

      {/* ── PAGE HEADER (HERO) ───────────────────────────────── */}
      <section className="lfd-hero" aria-labelledby="lfd-title">
        <div className="container">
          <div className="lfd-hero__grid">

            <div className="lfd-hero__content">
              <div className="lfd-hero__badges">
                <span className="lfd-badge lfd-badge--org">
                  Organiser: IMA Parippally
                </span>
                {isEarlyBird && (
                  <span className="lfd-badge lfd-badge--earlybird">
                    Early Bird Open
                  </span>
                )}
              </div>

              <h1 id="lfd-title" className="lfd-hero__title">
                LinkedIn for Doctors
              </h1>

              <p className="lfd-hero__subtitle">
                LinkedIn profile optimisation and job hunting for doctors and medical students
              </p>

              <dl className="lfd-hero__meta">
                <div className="lfd-meta-card">
                  <dt className="lfd-meta-card__label">
                    <Calendar size={15} strokeWidth={2.2} aria-hidden="true" />
                    Programme starts
                  </dt>
                  <dd className="lfd-meta-card__value">10 December 2026</dd>
                </div>
                <div className="lfd-meta-card">
                  <dt className="lfd-meta-card__label">
                    <Globe size={15} strokeWidth={2.2} aria-hidden="true" />
                    Registration
                  </dt>
                  <dd className="lfd-meta-card__value">Online through Google Forms</dd>
                </div>
              </dl>

              <div className="lfd-hero__cta">
                <a
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lfd-btn-primary"
                >
                  <span>Book Now</span>
                  <ExternalLink size={17} strokeWidth={2.3} aria-hidden="true" />
                </a>
                <a href="#registration-fees" className="lfd-btn-outline">
                  View Registration Fees
                </a>
              </div>
            </div>

            <div className="lfd-hero__visual">
              <div className="lfd-hero__image-frame">
                <img
                  src="/images/linkedin-for-doctors.jpg"
                  alt="Doctors and medical students optimising their LinkedIn profiles"
                  className="lfd-hero__image"
                  loading="eager"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── PROGRAMME DESCRIPTION ────────────────────────────── */}
      <section className="lfd-section lfd-section--white" aria-labelledby="lfd-desc-heading">
        <div className="container">
          <div className="lfd-desc-card">
            <span className="lfd-eyebrow">About the Programme</span>
            <h2 id="lfd-desc-heading" className="lfd-heading">Programme Overview</h2>
            <p className="lfd-desc-text">
              Learn how to turn your clinical training and experience into a clear LinkedIn profile.
              Practise finding medical roles in Kerala and abroad, connecting with colleagues and
              health-tech startups, and tailoring an application to a role that fits your qualifications.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT PARTICIPANTS RECEIVE ────────────────────────── */}
      <section className="lfd-section lfd-section--tint" aria-labelledby="lfd-receive-heading">
        <div className="container">
          <header className="lfd-section-header">
            <span className="lfd-eyebrow">Programme Format</span>
            <h2 id="lfd-receive-heading" className="lfd-heading">What Participants Receive</h2>
            <p className="lfd-receive-summary">
              5 PDF modules • 5 recorded sessions • 1 live masterclass
            </p>
          </header>

          <div className="lfd-deliverables-grid">
            {DELIVERABLES.map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="lfd-deliverable-card">
                  <div className="lfd-deliverable-card__icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2} />
                  </div>
                  <div className="lfd-deliverable-card__stat">
                    <span className="lfd-deliverable-card__count">{item.count}</span>
                    <span className="lfd-deliverable-card__label">{item.label}</span>
                  </div>
                  <p className="lfd-deliverable-card__detail">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── THE FIVE MODULES ─────────────────────────────────── */}
      <section className="lfd-section lfd-section--white" aria-labelledby="lfd-modules-heading">
        <div className="container">
          <header className="lfd-section-header">
            <span className="lfd-eyebrow">Curriculum</span>
            <h2 id="lfd-modules-heading" className="lfd-heading">The Five Modules</h2>
          </header>

          <ol className="lfd-modules-list" role="list">
            {FIVE_MODULES.map(mod => (
              <li key={mod.number} className="lfd-module-item">
                <span className="lfd-module-num" aria-hidden="true">{mod.number}</span>
                <div className="lfd-module-body">
                  <span className="lfd-module-kicker">Module {Number(mod.number)}</span>
                  <h3 className="lfd-module-title">{mod.title}</h3>
                </div>
                <CheckCircle2
                  size={20}
                  strokeWidth={2}
                  className="lfd-module-check"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── REGISTRATION FEES & BOTTOM CTA ───────────────────── */}
      <section
        id="registration-fees"
        className="lfd-section lfd-section--tint"
        aria-labelledby="lfd-fees-heading"
      >
        <div className="container">
          <header className="lfd-section-header">
            <span className="lfd-eyebrow">Fee Structure</span>
            <h2 id="lfd-fees-heading" className="lfd-heading">Registration Fees</h2>
            <p className="lfd-fees-notice">
              Early-bird fees apply through 10 December 2026, inclusive. Standard fees apply from 11 December 2026.
            </p>
            <div className="lfd-ist-indicator">
              <Clock size={14} strokeWidth={2.2} aria-hidden="true" />
              <span>
                {isEarlyBird
                  ? 'Active tier (IST): Early bird through 10 Dec 2026'
                  : 'Active tier (IST): Standard fees (from 11 Dec 2026)'}
              </span>
            </div>
          </header>

          {/* Desktop & Tablet Comparison Table */}
          <div className="lfd-fee-table-wrap">
            <table className="lfd-fee-table">
              <thead>
                <tr>
                  <th scope="col" className="lfd-fee-th lfd-fee-th--cat">
                    Category
                  </th>
                  <th
                    scope="col"
                    className={`lfd-fee-th ${isEarlyBird ? 'lfd-fee-col--active' : ''}`}
                  >
                    <div className="lfd-fee-th__inner">
                      <span>Early bird through 10 Dec 2026</span>
                      {isEarlyBird && (
                        <span className="lfd-active-pill">Active Now</span>
                      )}
                    </div>
                  </th>
                  <th
                    scope="col"
                    className={`lfd-fee-th ${!isEarlyBird ? 'lfd-fee-col--active' : ''}`}
                  >
                    <div className="lfd-fee-th__inner">
                      <span>From 11 Dec 2026</span>
                      {!isEarlyBird && (
                        <span className="lfd-active-pill">Current Fee</span>
                      )}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {FEE_ROWS.map(row => (
                  <tr key={row.category}>
                    <th scope="row" className="lfd-fee-cat">
                      {row.category}
                    </th>
                    <td className={`lfd-fee-cell ${isEarlyBird ? 'lfd-fee-col--active' : 'lfd-fee-col--muted'}`}>
                      <span className="lfd-fee-amount">{row.earlyBird}</span>
                    </td>
                    <td className={`lfd-fee-cell ${!isEarlyBird ? 'lfd-fee-col--active' : 'lfd-fee-col--muted'}`}>
                      <span className="lfd-fee-amount">{row.standard}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Fee Cards (shown on <= 600px for crisp readability) */}
          <div className="lfd-fee-mobile-list" aria-label="Registration fees by category">
            {FEE_ROWS.map(row => (
              <div key={row.category} className="lfd-fee-mobile-card">
                <h3 className="lfd-fee-mobile-card__title">{row.category}</h3>
                <div className="lfd-fee-mobile-card__tiers">
                  <div className={`lfd-fee-tier ${isEarlyBird ? 'lfd-fee-tier--active' : ''}`}>
                    <span className="lfd-fee-tier__label">
                      Early bird through 10 Dec 2026
                      {isEarlyBird && <em className="lfd-tier-tag">Active</em>}
                    </span>
                    <span className="lfd-fee-tier__price">{row.earlyBird}</span>
                  </div>
                  <div className={`lfd-fee-tier ${!isEarlyBird ? 'lfd-fee-tier--active' : ''}`}>
                    <span className="lfd-fee-tier__label">
                      From 11 Dec 2026
                      {!isEarlyBird && <em className="lfd-tier-tag">Current</em>}
                    </span>
                    <span className="lfd-fee-tier__price">{row.standard}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Online Registration CTA */}
          <div className="lfd-bottom-cta">
            <p className="lfd-bottom-cta__note">
              Limited seats. Choose your registration category and complete your booking online.
            </p>
            <a
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lfd-btn-primary lfd-btn-primary--lg"
            >
              <span>Book Now</span>
              <ExternalLink size={18} strokeWidth={2.3} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
