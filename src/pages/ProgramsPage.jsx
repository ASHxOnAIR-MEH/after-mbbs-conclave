import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import programs from '../data/programs';
import usePageMeta from '../utils/usePageMeta';
import './ProgramsPage.css';

const CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Career', value: 'career' },
  { label: 'Academic', value: 'academic' },
  { label: 'Professional', value: 'professional' },
  { label: 'Community', value: 'community' },
  { label: 'Workshops', value: 'workshops' },
];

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

function ProgramCard({ program }) {
  const hasExternal = program.externalUrl && program.externalUrl.trim().length > 0;

  return (
    <article className={`program-card card ${program.featured ? 'card--featured' : ''}`}>
      {program.image && (
        <div className="program-card__image-wrap">
          <img
            src={program.image}
            alt={`${program.title} — ${program.subtitle}`}
            className="program-card__image"
            loading="lazy"
          />
          {program.featured && (
            <div className="program-card__featured-badge">
              <span className="badge badge--featured">Featured</span>
            </div>
          )}
        </div>
      )}
      <div className="program-card__body">
        <div className="program-card__meta">
          <span className="badge badge--green">{program.category}</span>
          {program.date && <time className="program-card__date" dateTime={program.date}>{program.date}</time>}
        </div>
        <h3 className="program-card__title">{program.title}</h3>
        {program.subtitle && <p className="program-card__subtitle">{program.subtitle}</p>}
        <p className="program-card__desc">{program.shortDescription}</p>
        <div className="program-card__actions">
          <Link to={`/programs/${program.slug}`} className="btn btn-primary">
            View Program
          </Link>
          {hasExternal && (
            <a
              href={program.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Visit Website
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProgramsPage() {
  const ref = useReveal();
  const [activeCategory, setActiveCategory] = useState('all');

  usePageMeta({
    title: 'Programs & Initiatives | IMA Parippally Branch',
    description:
      'Explore official programs, career development workshops, CME sessions, and healthcare initiatives organised by IMA Parippally.',
    canonicalPath: '/programs',
  });

  const featuredPrograms = programs.filter(p => p.featured);
  const allPrograms = programs.filter(p => !p.featured);

  // Filter — only show category filters if we have multiple categories
  const uniqueCategories = [...new Set(programs.map(p => p.categorySlug))];
  const showFilters = uniqueCategories.length > 1;

  const filteredPrograms = activeCategory === 'all'
    ? allPrograms
    : allPrograms.filter(p => p.categorySlug === activeCategory);

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Programs page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">IMA Parippally</span>
          <h1>Programs</h1>
          <p>
            Professional, educational and community initiatives organised and supported by
            IMA Parippally Branch.
          </p>
        </div>
      </section>

      {/* Featured Programs */}
      {featuredPrograms.length > 0 && (
        <section className="section section--ivory featured-section" aria-labelledby="featured-programs-heading">
          <div className="container">
            <header className="section-header section-header--center">
              <span className="eyebrow">Flagship Initiative</span>
              <h2 id="featured-programs-heading" className="heading-xl reveal">Featured Program</h2>
              <div className="divider divider--center reveal reveal-delay-1" />
            </header>
            <div className="featured-programs-list">
              {featuredPrograms.map(p => (
                <article key={p.id} className="featured-program-block reveal">
                  <div className="featured-program-block__image-col">
                    {p.image && (
                      <div className="featured-program-block__img-wrap">
                        <img
                          src={p.image}
                          alt={`${p.title} — ${p.subtitle}`}
                          loading="lazy"
                        />
                      </div>
                    )}
                  </div>
                  <div className="featured-program-block__content">
                    <div className="featured-program-block__badges">
                      <span className="badge badge--gold">Flagship Initiative</span>
                      <span className="badge badge--green">{p.category}</span>
                    </div>
                    <h3 className="featured-program-block__title">{p.title}</h3>
                    <p className="featured-program-block__subtitle">{p.subtitle}</p>
                    <p className="featured-program-block__desc">{p.shortDescription}</p>
                    {p.themes && p.themes.length > 0 && (
                      <div className="featured-program-block__themes">
                        {p.themes.slice(0, 5).map(t => (
                          <span key={t} className="theme-tag">{t}</span>
                        ))}
                        {p.themes.length > 5 && (
                          <span className="theme-tag theme-tag--more">+{p.themes.length - 5} more</span>
                        )}
                      </div>
                    )}
                    <div className="featured-program-block__actions">
                      <Link to={`/programs/${p.slug}`} className="btn btn-primary btn-lg">
                        View Program
                      </Link>
                      {p.externalUrl && (
                        <a
                          href={p.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary"
                        >
                          Visit Program Website
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Programs */}
      <section className="section section--white" aria-labelledby="all-programs-heading">
        <div className="container">
          <div className="programs-header-row">
            <div>
              <span className="eyebrow">All Initiatives</span>
              <h2 id="all-programs-heading" className="heading-xl reveal">All Programs</h2>
            </div>
            {showFilters && (
              <div className="programs-filters" role="group" aria-label="Filter programs by category">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.value}
                    className={`filter-btn ${activeCategory === cat.value ? 'filter-btn--active' : ''}`}
                    onClick={() => setActiveCategory(cat.value)}
                    aria-pressed={activeCategory === cat.value}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredPrograms.length > 0 ? (
            <div className="programs-grid reveal">
              {filteredPrograms.map(p => (
                <ProgramCard key={p.id} program={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">📋</div>
              <h3>More Programs Coming Soon</h3>
              <p>
                IMA Parippally regularly organises CME programmes, workshops, community health
                initiatives and professional development events. Check back for upcoming announcements.
              </p>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
