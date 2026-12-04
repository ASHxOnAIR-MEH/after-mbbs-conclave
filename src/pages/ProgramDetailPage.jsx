import React, { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import programs from '../data/programs';
import usePageMeta from '../utils/usePageMeta';
import AfterMbbsConclavePage from './AfterMbbsConclavePage';
import './ProgramDetailPage.css';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    ref.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function ProgramDetailPage() {
  const { slug } = useParams();

  if (slug === 'career-after-mbbs') {
    return <AfterMbbsConclavePage />;
  }

  const ref = useReveal();
  const program = programs.find(p => p.slug === slug);

  if (!program) {
    return <Navigate to="/programs" replace />;
  }

  const hasExternalUrl = program?.externalUrl && program.externalUrl.trim().length > 0;

  usePageMeta({
    title: program ? `${program.title} – ${program.subtitle} | IMA Parippally` : 'Program | IMA Parippally',
    description: program?.shortDescription || 'Program information from Indian Medical Association Parippally Branch.',
    canonicalPath: program ? `/programs/${program.slug}` : '/programs',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Breadcrumb */}
      <nav className="breadcrumb-nav section--ivory" aria-label="Breadcrumb">
        <div className="container">
          <ol className="breadcrumb" role="list">
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">›</li>
            <li><Link to="/programs">Programs</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">{program.title}</li>
          </ol>
        </div>
      </nav>

      {/* Program Hero */}
      <section className="program-detail-hero" aria-label="Program header">
        <div className="program-detail-hero__bg" aria-hidden="true" />
        <div className="container">
          <div className="program-detail-hero__content">
            <div className="program-detail-hero__meta reveal">
              <span className="badge badge--gold">IMA Parippally Program</span>
              <span className="badge badge--green">{program.category}</span>
            </div>
            <h1 className="program-detail-hero__title reveal reveal-delay-1">{program.title}</h1>
            <p className="program-detail-hero__subtitle reveal reveal-delay-2">{program.subtitle}</p>
            {(program.date || program.venue) && (
              <div className="program-detail-hero__info reveal reveal-delay-3">
                {program.date && (
                  <span className="program-detail-info-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                    {program.date}
                  </span>
                )}
                {program.venue && (
                  <span className="program-detail-info-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    {program.venue}
                  </span>
                )}
                <span className="program-detail-info-item">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                  {program.organizer}
                </span>
              </div>
            )}
            <div className="program-detail-hero__actions reveal reveal-delay-4">
              {hasExternalUrl ? (
                <a
                  href={program.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-lg"
                >
                  Visit Program Website
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </a>
              ) : (
                <Link to="/contact" className="btn btn-gold btn-lg">
                  Enquire About This Program
                </Link>
              )}
              <Link to="/programs" className="btn btn-ghost">
                ← All Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Program Image */}
      {program.image && (
        <div className="program-detail-image-bar">
          <div className="container">
            <div className="program-detail-image-wrap">
              <img
                src={program.image}
                alt={`${program.title} — ${program.subtitle}`}
                className="program-detail-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}

      {/* Overview */}
      <section className="section section--ivory" aria-labelledby="program-overview-heading">
        <div className="container">
          <div className="program-detail-body">
            <div className="program-detail-main">
              <span className="eyebrow">Overview</span>
              <h2 id="program-overview-heading" className="heading-lg reveal" style={{ marginBottom: '24px' }}>
                About This Program
              </h2>
              {program.description.split('\n\n').map((para, i) => (
                <p key={i} className="program-detail-para reveal reveal-delay-1">
                  {para.trim()}
                </p>
              ))}

              {/* Themes */}
              {program.themes && program.themes.length > 0 && (
                <div className="program-themes-block reveal reveal-delay-2">
                  <h3 className="program-themes-block__title">Key Themes Covered</h3>
                  <div className="program-themes-grid">
                    {program.themes.map((theme, i) => (
                      <div key={theme} className={`program-theme-item reveal reveal-delay-${(i % 3) + 1}`}>
                        <span className="program-theme-item__check" aria-hidden="true">✓</span>
                        <span>{theme}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="program-detail-sidebar">
              <div className="program-sidebar-card reveal">
                <h3 className="program-sidebar-card__title">Program Details</h3>
                <div className="program-sidebar-card__items">
                  <div className="program-sidebar-item">
                    <span className="program-sidebar-item__label">Organiser</span>
                    <span className="program-sidebar-item__value">{program.organizer}</span>
                  </div>
                  <div className="program-sidebar-item">
                    <span className="program-sidebar-item__label">Category</span>
                    <span className="program-sidebar-item__value">{program.category}</span>
                  </div>
                  {program.date && (
                    <div className="program-sidebar-item">
                      <span className="program-sidebar-item__label">Date</span>
                      <span className="program-sidebar-item__value">{program.date}</span>
                    </div>
                  )}
                  {program.venue && (
                    <div className="program-sidebar-item">
                      <span className="program-sidebar-item__label">Venue</span>
                      <span className="program-sidebar-item__value">{program.venue}</span>
                    </div>
                  )}
                  <div className="program-sidebar-item">
                    <span className="program-sidebar-item__label">Status</span>
                    <span className="badge badge--gold" style={{ marginTop: '4px' }}>
                      {program.status === 'featured' ? 'Featured Program' : program.status}
                    </span>
                  </div>
                </div>

                {hasExternalUrl ? (
                  <a
                    href={program.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}
                  >
                    Visit Program Website
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}
                  >
                    Enquire Now
                  </Link>
                )}

                <Link
                  to="/programs"
                  className="btn btn-secondary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '10px' }}
                >
                  All Programs
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Highlights */}
      {program.highlights && program.highlights.length > 0 && (
        <section className="section section--white" aria-labelledby="highlights-heading">
          <div className="container">
            <header className="section-header section-header--center">
              <span className="eyebrow">What to Expect</span>
              <h2 id="highlights-heading" className="heading-xl reveal">Program Highlights</h2>
              <div className="divider divider--center reveal reveal-delay-1" />
            </header>
            <div className="highlights-grid">
              {program.highlights.map((h, i) => (
                <div key={h.title} className={`highlight-card reveal reveal-delay-${(i % 3) + 1}`}>
                  <span className="highlight-card__icon" aria-hidden="true">{h.icon}</span>
                  <h3 className="highlight-card__title">{h.title}</h3>
                  <p className="highlight-card__desc">{h.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section section--green program-detail-cta" aria-label="Program call to action">
        <div className="container">
          <div className="program-detail-cta__inner reveal">
            <div className="program-detail-cta__text">
              <h2>Interested in This Program?</h2>
              <p>
                Contact IMA Parippally for more information about this program and
                upcoming editions.
              </p>
            </div>
            <div className="program-detail-cta__actions">
              {hasExternalUrl ? (
                <a
                  href={program.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-lg"
                >
                  Visit Program Website
                </a>
              ) : (
                <a href="tel:+918281980653" className="btn btn-gold btn-lg">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                  Call IMA Parippally
                </a>
              )}
              <Link to="/contact" className="btn btn-ghost">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
