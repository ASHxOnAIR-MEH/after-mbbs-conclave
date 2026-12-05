import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../data/siteConfig';
import programs from '../data/programs';
import schemes, { IMA_KERALA_SCHEMES_URL } from '../data/schemes';
import SchemeModal from '../components/SchemeModal';
import usePageMeta from '../utils/usePageMeta';
import './HomePage.css';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    const elements = el.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

function StatItem({ number, label }) {
  return (
    <div className="stat-item reveal">
      <span className="stat-number">{number}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

function PillarCard({ icon, title, description, delay }) {
  return (
    <div className={`pillar-card reveal reveal-delay-${delay}`}>
      <div className="pillar-card__icon" aria-hidden="true">{icon}</div>
      <h3 className="pillar-card__title">{title}</h3>
      <p className="pillar-card__desc">{description}</p>
    </div>
  );
}

export default function HomePage() {
  const pageRef = useReveal();
  const [selectedScheme, setSelectedScheme] = useState(null);
  const upcomingProgram = programs.find(p => p.lifecycle === 'upcoming');
  const featuredProgram = programs.find(p => p.featured);

  usePageMeta({
    title: 'Indian Medical Association (IMA) Parippally Branch, Kerala | Official Website',
    description:
      'Official website of the Indian Medical Association (IMA) Parippally Branch, Kerala. Explore medical programs, professional initiatives, doctor welfare activities, community health initiatives, news and updates.',
    canonicalPath: '/',
  });

  return (
    <main id="main-content" ref={pageRef}>

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="home-hero" aria-labelledby="hero-heading">
        <div className="home-hero__bg" aria-hidden="true" />
        <div className="container">
          <div className="home-hero__content">
            <div className="home-hero__org reveal">
              <img
                src={siteConfig.logo}
                alt="IMA Parippally Official Logo"
                className="home-hero__logo"
                loading="eager"
                width="64"
                height="64"
              />
              <div className="home-hero__org-text">
                <span className="home-hero__ima">IMA Parippally</span>
                <span className="home-hero__branch">Indian Medical Association · Parippally Branch, Kerala</span>
                <span className="home-hero__accent-line" aria-hidden="true" />
              </div>
            </div>

            <h1 id="hero-heading" className="home-hero__heading reveal reveal-delay-1">
              Empowering future<br />doctors in the new era.
            </h1>

            <p className="home-hero__sub reveal reveal-delay-2">
              Our programmes bridge the gap between medical education and practice,
              helping future doctors navigate the new era of healthcare thoughtfully in their work.
            </p>

            <div className="home-hero__actions reveal reveal-delay-3">
              <Link to="/membership" className="btn btn-primary btn-lg home-hero__btn-primary">
                Join IMA
              </Link>
              <Link to="/programs" className="btn btn-secondary btn-lg home-hero__btn-secondary">
                Explore Programs
              </Link>
            </div>
          </div>

          <div className="home-hero__mobile-visual">
            <img
              src="/images/ima-parippally-hero-doctors.jpg"
              alt="Senior doctor mentoring medical students and young doctors"
              className="home-hero__mobile-img"
              loading="eager"
            />
          </div>
        </div>
        <div className="home-hero__scroll-indicator" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ── PILLARS ───────────────────────────────────────── */}
      <section className="section section--ivory" aria-labelledby="pillars-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">What We Stand For</span>
            <h2 id="pillars-heading" className="heading-xl reveal">Our Mission & Values</h2>
            <p className="lead reveal reveal-delay-1">
              IMA Parippally is committed to advancing the medical profession, supporting doctors and serving the wider community of Parippally and beyond.
            </p>
            <div className="divider divider--center reveal reveal-delay-2" />
          </header>

          <div className="grid-3 pillars-grid">
            <PillarCard
              icon="🏥"
              title="Medical Excellence"
              description="Promoting the highest standards of medical practice, ethics and continuing education among our members."
              delay="1"
            />
            <PillarCard
              icon="👨‍⚕️"
              title="Doctor Welfare"
              description="Supporting the professional, social and personal wellbeing of doctors and healthcare professionals."
              delay="2"
            />
            <PillarCard
              icon="🌱"
              title="Community Health"
              description="Actively engaging in public health initiatives and community service to improve healthcare outcomes."
              delay="3"
            />
            <PillarCard
              icon="🎓"
              title="Professional Development"
              description="Facilitating CME, workshops, seminars and career development programs for medical professionals."
              delay="1"
            />
            <PillarCard
              icon="🤝"
              title="Professional Network"
              description="Building a strong community of medical professionals for collaboration, mentorship and mutual support."
              delay="2"
            />
            <PillarCard
              icon="🔬"
              title="Medical Innovation"
              description="Encouraging innovation, research and entrepreneurship in healthcare and the medical sciences."
              delay="3"
            />
          </div>
        </div>
      </section>

      {/* ── UPCOMING PROGRAMME SPOTLIGHT ──────────────────── */}
      {upcomingProgram && (
        <section className="section home-upcoming-section" aria-labelledby="upcoming-spotlight-heading">
          <div className="container">
            <div className="home-upcoming-card reveal">
              <div className="home-upcoming-card__content">
                <div className="home-upcoming-card__badges">
                  <span className="home-upcoming-badge">Upcoming Programme</span>
                  <span className="badge badge--green">{upcomingProgram.category}</span>
                </div>
                <h2 id="upcoming-spotlight-heading" className="home-upcoming-card__title">
                  {upcomingProgram.title}
                </h2>
                <p className="home-upcoming-card__subtitle">{upcomingProgram.subtitle}</p>
                <p className="home-upcoming-card__desc">{upcomingProgram.shortDescription}</p>
                <div className="home-upcoming-card__meta">
                  <span>📅 {upcomingProgram.date}</span>
                  {upcomingProgram.mode && <span>• {upcomingProgram.mode}</span>}
                </div>
                <div className="home-upcoming-card__actions">
                  <Link to={`/programs/${upcomingProgram.slug}`} className="home-upcoming-btn-primary">
                    View Programme
                  </Link>
                  {upcomingProgram.externalUrl && (
                    <a
                      href={upcomingProgram.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="home-upcoming-btn-secondary"
                    >
                      {upcomingProgram.externalCtaLabel || 'Book Now'}
                    </a>
                  )}
                </div>
              </div>
              {upcomingProgram.image && (
                <Link to={`/programs/${upcomingProgram.slug}`} className="home-upcoming-card__image-wrap">
                  <img
                    src={upcomingProgram.image}
                    alt={`${upcomingProgram.title} — ${upcomingProgram.subtitle}`}
                    className="home-upcoming-card__image"
                    loading="lazy"
                  />
                </Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── FEATURED PROGRAM ──────────────────────────────── */}
      {featuredProgram && (
        <section className="section featured-program-section" aria-labelledby="featured-program-heading">
          <div className="container">
            <div className="featured-program-inner">
              <div className="featured-program__meta reveal">
                <span className="eyebrow eyebrow--light">Featured Program</span>
                <span className="badge badge--gold" style={{ marginLeft: '12px' }}>
                  Flagship Conclave
                </span>
                <span className="badge" style={{ marginLeft: '8px', background: '#ffffff', color: '#123c35', border: '1px solid #bce1d3', fontWeight: 700 }}>
                  Past Program · {featuredProgram.status}
                </span>
              </div>
              <div className="featured-program__content">
                <div className="featured-program__text">
                  <h2 id="featured-program-heading" className="featured-program__title reveal reveal-delay-1">
                    {featuredProgram.title}
                  </h2>
                  <p className="featured-program__subtitle reveal reveal-delay-2">
                    {featuredProgram.subtitle}
                  </p>
                  <p className="featured-program__desc reveal reveal-delay-3">
                    {featuredProgram.shortDescription}
                  </p>
                  <div className="featured-program__meta-details reveal reveal-delay-3" style={{ display: 'flex', gap: '16px', margin: '14px 0', flexWrap: 'wrap', fontSize: '0.9rem', color: '#0d5242', fontWeight: 600 }}>
                    <span>📅 {featuredProgram.date}</span>
                    <span>📍 {featuredProgram.venue}</span>
                  </div>
                  <div className="featured-program__themes reveal reveal-delay-4">
                    {featuredProgram.themes.slice(0, 6).map(theme => (
                      <span key={theme} className="theme-tag">{theme}</span>
                    ))}
                  </div>
                  <div className="featured-program__actions reveal reveal-delay-4">
                    <Link to={`/programs/${featuredProgram.slug}`} className="btn btn-primary btn-lg">
                      Open Conclave Website
                    </Link>
                    <Link to={featuredProgram.registrationPath || `/programs/${featuredProgram.slug}#register`} className="btn btn-secondary btn-lg">
                      Registration Window
                    </Link>
                    <Link to="/programs" className="btn btn-secondary btn-lg">
                      All Programs
                    </Link>
                  </div>
                </div>
                <div className="featured-program__image-wrap reveal reveal-delay-2">
                  <img
                    src={featuredProgram.image}
                    alt={`${featuredProgram.title} – ${featuredProgram.subtitle}`}
                    className="featured-program__image"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── WHY JOIN ──────────────────────────────────────── */}
      <section className="section section--white why-join-section" aria-labelledby="why-join-heading">
        <div className="container">
          <div className="why-join-inner">
            <div className="why-join__text">
              <span className="eyebrow">Membership</span>
              <h2 id="why-join-heading" className="heading-xl reveal">Join IMA Parippally</h2>
              <div className="divider reveal reveal-delay-1" />
              <p className="lead reveal reveal-delay-2" style={{ marginTop: '20px' }}>
                Joining IMA Parippally connects you with a respected community of medical professionals. As a member, you gain access to professional support, academic programmes, welfare schemes and collective advocacy for the medical community.
              </p>
              <ul className="why-join__list reveal reveal-delay-3">
                <li>
                  <span className="why-join__check" aria-hidden="true">✓</span>
                  Professional community and peer networking
                </li>
                <li>
                  <span className="why-join__check" aria-hidden="true">✓</span>
                  CME programmes and continuing education
                </li>
                <li>
                  <span className="why-join__check" aria-hidden="true">✓</span>
                  Professional welfare and support schemes
                </li>
                <li>
                  <span className="why-join__check" aria-hidden="true">✓</span>
                  Career and professional development programs
                </li>
                <li>
                  <span className="why-join__check" aria-hidden="true">✓</span>
                  Community health and social service initiatives
                </li>
                <li>
                  <span className="why-join__check" aria-hidden="true">✓</span>
                  Collective representation and professional advocacy
                </li>
              </ul>
              <div className="reveal reveal-delay-4" style={{ marginTop: '32px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/membership" className="btn btn-primary btn-lg">
                  Join IMA Parippally
                </Link>
                <a
                  href={siteConfig.membershipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  Official IMA Registration ↗
                </a>
              </div>
            </div>
            <div className="why-join__visual reveal reveal-delay-2">
              <div className="why-join__badge-stack">
                <div className="association-badge">
                  <img
                    src={siteConfig.logo}
                    alt="IMA Parippally"
                    className="association-badge__logo"
                  />
                  <div className="association-badge__text">
                    <strong>IMA Parippally</strong>
                    <span>Indian Medical Association</span>
                    <span>Parippally Branch, Kerala</span>
                  </div>
                </div>
                <div className="why-join__highlights">
                  <div className="highlight-item">
                    <span className="highlight-item__icon" aria-hidden="true">🏆</span>
                    <span>Professional Recognition</span>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-item__icon" aria-hidden="true">📋</span>
                    <span>IMA Membership Card</span>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-item__icon" aria-hidden="true">🌐</span>
                    <span>National IMA Network</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TALK TO US / CONTACT STRIP ────────────────────── */}
      <section className="contact-strip section--green-bg" aria-labelledby="talk-to-us-heading">
        <div className="container">
          <div className="contact-strip__inner">
            <div className="contact-strip__text reveal">
              <h2 id="talk-to-us-heading" className="contact-strip__heading">Talk to Us — IMA Parippally</h2>
              <p>Reach us directly for membership enquiries, programme information, or send an anonymous WhatsApp message to 8281980653.</p>
            </div>
            <div className="contact-strip__actions reveal reveal-delay-1">
              <a href={siteConfig.phoneLink} className="btn btn-primary btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                Call IMA Parippally
              </a>
              <a
                href={siteConfig.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Talk Anonymously (WhatsApp)
              </a>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMA KERALA STATE ──────────────────────────────── */}
      <section className="section section--ivory home-kerala-section" aria-labelledby="kerala-state-heading">
        <div className="container">
          <div className="home-kerala-card">
            <div className="home-kerala-card__body">
              <span className="eyebrow">State Branch</span>
              <h2 id="kerala-state-heading" className="heading-lg">IMA Kerala State Branch</h2>
              <p className="home-kerala-card__desc">
                IMA Parippally operates under the Indian Medical Association Kerala State Branch — representing over 35,000 doctors across Kerala with welfare schemes, professional protection, academic initiatives, employment support, and community health leadership.
              </p>
              <div className="home-kerala-card__actions">
                <a
                  href={siteConfig.keralaState.homeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  Visit IMA Kerala State Branch ↗
                </a>
                <Link to="/quick-links" className="btn btn-secondary">
                  Quick Links
                </Link>
                <Link to="/job-portal" className="btn btn-secondary">
                  Job Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCHEMES OF IMA KERALA STATE ───────────────────── */}
      <section className="section section--white home-schemes-section" aria-labelledby="home-schemes-heading">
        <div className="container">
          <div className="home-schemes-header">
            <div>
              <span className="eyebrow">Welfare &amp; Protection</span>
              <h2 id="home-schemes-heading" className="heading-xl">Schemes of IMA Kerala State</h2>
              <p className="lead home-schemes-header__desc">
                Explore all {schemes.length} official IMA Kerala State schemes. Click any scheme to view its full details, eligibility, fees, and contact information, or click <strong>Learn More</strong> to visit the state portal.
              </p>
            </div>
            <div className="home-schemes-header__actions">
              <Link to="/schemes" className="btn btn-secondary">
                Open Schemes Page
              </Link>
              <a
                href={IMA_KERALA_SCHEMES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                All Schemes on IMA Kerala ↗
              </a>
            </div>
          </div>

          <div className="home-schemes-grid">
            {schemes.map((scheme) => (
              <article key={scheme.id} className="home-scheme-card">
                <div>
                  <span className="home-scheme-card__badge">{scheme.category}</span>
                  <h3 className="home-scheme-card__title">
                    <button
                      type="button"
                      className="home-scheme-card__title-btn"
                      onClick={() => setSelectedScheme(scheme)}
                    >
                      {scheme.title}
                    </button>
                  </h3>
                  <p className="home-scheme-card__brief">{scheme.shortBrief}</p>
                </div>
                <div className="home-scheme-card__actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedScheme(scheme)}
                  >
                    View Details
                  </button>
                  <a
                    href={scheme.externalLink || IMA_KERALA_SCHEMES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Learn More ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SchemeModal scheme={selectedScheme} onClose={() => setSelectedScheme(null)} />

    </main>
  );
}
