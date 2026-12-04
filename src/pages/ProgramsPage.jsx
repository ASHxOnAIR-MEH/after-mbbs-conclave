import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import programs from '../data/programs';
import usePageMeta from '../utils/usePageMeta';
import './ProgramsPage.css';

const VALID_TABS = ['all', 'ongoing', 'upcoming', 'past'];

function getTabFromLocation(searchParams, hash) {
  const paramTab = searchParams.get('tab');
  if (paramTab && VALID_TABS.includes(paramTab)) return paramTab;
  const cleanHash = (hash || '').replace('#', '').toLowerCase();
  if (VALID_TABS.includes(cleanHash)) return cleanHash;
  return 'all';
}

function useReveal(dep) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      }),
      { threshold: 0.05 }
    );
    const elements = ref.current.querySelectorAll('.reveal');
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [dep]);
  return ref;
}

function LifecycleBadge({ lifecycle, status }) {
  if (lifecycle === 'ongoing') {
    return <span className="badge badge--ongoing">● {status || 'Ongoing Program'}</span>;
  }
  if (lifecycle === 'upcoming') {
    return <span className="badge badge--upcoming">{status || 'Upcoming Program'}</span>;
  }
  return <span className="badge badge--past">Past Program · {status || 'Completed'}</span>;
}

function ProgramCard({ program }) {
  const hasExternal = program.externalUrl && program.externalUrl.trim().length > 0;
  const regPath = program.registrationPath;

  return (
    <article className={`program-card card ${program.featured ? 'card--featured' : ''}`}>
      {program.image && (
        <Link to={`/programs/${program.slug}`} className="program-card__image-wrap" aria-label={`View ${program.title}`}>
          <img
            src={program.image}
            alt={`${program.title} — ${program.subtitle}`}
            className="program-card__image"
            loading="lazy"
          />
          <div className="program-card__featured-badge">
            <LifecycleBadge lifecycle={program.lifecycle} status={program.status} />
          </div>
        </Link>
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
            View Programme
          </Link>
          {regPath && (
            <Link to={regPath} className="btn btn-secondary">
              Registration Window
            </Link>
          )}
          {hasExternal && (
            <a
              href={program.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              {program.externalCtaLabel || 'Visit Website'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function PastFeaturedShowcase({ program }) {
  const hasExternal = program.externalUrl && program.externalUrl.trim().length > 0;
  const regPath = program.registrationPath || `/programs/${program.slug}#register`;

  return (
    <article className="past-program-showcase reveal">
      <div className="past-program-showcase__poster-col">
        {program.image && (
          <div className="past-program-showcase__poster-frame">
            <img
              src={program.image}
              alt={`${program.title} — ${program.subtitle} Official Poster`}
              className="past-program-showcase__poster"
              loading="lazy"
            />
          </div>
        )}
      </div>

      <div className="past-program-showcase__content">
        <div className="past-program-showcase__badges">
          <LifecycleBadge lifecycle={program.lifecycle} status={program.status} />
          <span className="badge badge--gold">Flagship Conclave</span>
          <span className="badge badge--green">{program.category}</span>
        </div>

        <h3 className="past-program-showcase__title">{program.title}</h3>
        {program.subtitle && (
          <p className="past-program-showcase__subtitle">{program.subtitle}</p>
        )}

        <p className="past-program-showcase__desc">{program.shortDescription}</p>

        <div className="past-program-showcase__details">
          {program.date && (
            <div className="past-detail-item">
              <span className="past-detail-label">Dates</span>
              <span className="past-detail-value">📅 {program.date}</span>
            </div>
          )}
          {program.venue && (
            <div className="past-detail-item">
              <span className="past-detail-label">Venue</span>
              <span className="past-detail-value">📍 {program.venue}</span>
            </div>
          )}
          {program.mode && (
            <div className="past-detail-item">
              <span className="past-detail-label">Format</span>
              <span className="past-detail-value">🌐 {program.mode}</span>
            </div>
          )}
          {program.organizer && (
            <div className="past-detail-item">
              <span className="past-detail-label">Organised By</span>
              <span className="past-detail-value">🏥 {program.organizer}</span>
            </div>
          )}
          {program.sponsor && (
            <div className="past-detail-item">
              <span className="past-detail-label">Promo Sponsor</span>
              <span className="past-detail-value">✨ {program.sponsor}</span>
            </div>
          )}
        </div>

        {program.themes && program.themes.length > 0 && (
          <div className="past-program-showcase__themes">
            {program.themes.map(theme => (
              <span key={theme} className="theme-tag">{theme}</span>
            ))}
          </div>
        )}

        <div className="past-program-showcase__actions">
          <Link to={`/programs/${program.slug}`} className="btn btn-primary btn-lg">
            Open Conclave Website
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Link>
          <Link to={regPath} className="btn btn-secondary btn-lg">
            Registration Window
          </Link>
          {hasExternal && (
            <a
              href={program.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Visit Program Website
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProgramsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(() =>
    getTabFromLocation(searchParams, location.hash)
  );
  const ref = useReveal(activeTab);

  usePageMeta({
    title: 'Programs & Initiatives (Ongoing, Upcoming & Past) | IMA Parippally Branch',
    description:
      'Explore ongoing, upcoming, and past official programs, medical career conclaves, CME sessions, and community initiatives organised by IMA Parippally Branch.',
    canonicalPath: '/programs',
  });

  useEffect(() => {
    setActiveTab(getTabFromLocation(searchParams, location.hash));
  }, [searchParams, location.hash]);

  const handleSelectTab = (tabValue) => {
    setActiveTab(tabValue);
    if (tabValue === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tab: tabValue }, { replace: true });
    }
  };

  const ongoingPrograms = programs.filter(p => p.lifecycle === 'ongoing');
  const upcomingPrograms = programs.filter(p => p.lifecycle === 'upcoming');
  const pastPrograms = programs.filter(p => p.lifecycle === 'past');

  const pastFeatured = pastPrograms.filter(p => p.featured);
  const pastStandard = pastPrograms.filter(p => !p.featured);

  const lifecycleTabs = [
    { label: 'All Programs', value: 'all', count: programs.length },
    { label: 'Ongoing Programs', value: 'ongoing', count: ongoingPrograms.length },
    { label: 'Upcoming Programs', value: 'upcoming', count: upcomingPrograms.length },
    { label: 'Past Programs', value: 'past', count: pastPrograms.length },
  ];

  const showOngoing = activeTab === 'all' || activeTab === 'ongoing';
  const showUpcoming = activeTab === 'all' || activeTab === 'upcoming';
  const showPast = activeTab === 'all' || activeTab === 'past';

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Programs page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">IMA Parippally</span>
          <h1>Programs &amp; Initiatives</h1>
          <p>
            Ongoing, upcoming, and past professional, academic, and community health
            initiatives organised by IMA Parippally Branch, Kerala.
          </p>
        </div>
      </section>

      {/* Lifecycle Navigation Tabs */}
      <div className="programs-tabs-bar" role="navigation" aria-label="Program status sections">
        <div className="container">
          <div className="programs-tabs-list" role="tablist" aria-label="Filter programs by status">
            {lifecycleTabs.map(tab => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.value}
                className={`programs-tab-btn ${activeTab === tab.value ? 'programs-tab-btn--active' : ''}`}
                onClick={() => handleSelectTab(tab.value)}
              >
                <span>{tab.label}</span>
                <span className="programs-tab-count">{tab.count}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── ONGOING PROGRAMS ─────────────────────────────────── */}
      {showOngoing && (
        <section id="ongoing" className="section section--white programs-lifecycle-section" aria-labelledby="ongoing-programs-heading">
          <div className="container">
            <div className="programs-section-head">
              <div>
                <span className="eyebrow">Active Now</span>
                <h2 id="ongoing-programs-heading" className="heading-xl reveal">Ongoing Programs</h2>
                <p className="programs-section-sub">
                  Active educational, professional development, and community initiatives currently underway at IMA Parippally.
                </p>
              </div>
              <span className="badge badge--ongoing">
                {ongoingPrograms.length} Active
              </span>
            </div>

            {ongoingPrograms.length > 0 ? (
              <div className="programs-grid reveal">
                {ongoingPrograms.map(p => (
                  <ProgramCard key={p.id} program={p} />
                ))}
              </div>
            ) : (
              <div className="programs-empty-card reveal">
                <div className="programs-empty-card__icon" aria-hidden="true">🩺</div>
                <div className="programs-empty-card__body">
                  <h3>No Ongoing Programs at the Moment</h3>
                  <p>
                    Ongoing branch CMEs, doctor welfare drives, and public health initiatives will appear here whenever active.
                  </p>
                </div>
                <div className="programs-empty-card__actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleSelectTab('upcoming')}
                  >
                    View Upcoming Programs ({upcomingPrograms.length})
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSelectTab('past')}
                  >
                    Past Programs ({pastPrograms.length})
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── UPCOMING PROGRAMS ────────────────────────────────── */}
      {showUpcoming && (
        <section id="upcoming" className="section section--ivory programs-lifecycle-section" aria-labelledby="upcoming-programs-heading">
          <div className="container">
            <div className="programs-section-head">
              <div>
                <span className="eyebrow">Scheduled Next</span>
                <h2 id="upcoming-programs-heading" className="heading-xl reveal">Upcoming Programs</h2>
                <p className="programs-section-sub">
                  Forthcoming CME sessions, workshops, conferences, and community outreach initiatives scheduled by the branch.
                </p>
              </div>
              <span className="badge badge--upcoming">
                {upcomingPrograms.length} Scheduled
              </span>
            </div>

            {upcomingPrograms.length > 0 ? (
              <div className="programs-grid reveal">
                {upcomingPrograms.map(p => (
                  <ProgramCard key={p.id} program={p} />
                ))}
              </div>
            ) : (
              <div className="programs-empty-card reveal">
                <div className="programs-empty-card__icon" aria-hidden="true">📅</div>
                <div className="programs-empty-card__body">
                  <h3>Upcoming Programs — To Be Announced</h3>
                  <p>
                    New CME programmes, career workshops, and community health initiatives will be published here once confirmed by the branch committee.
                  </p>
                </div>
                <div className="programs-empty-card__actions">
                  <Link to="/news" className="btn btn-secondary btn-sm">
                    News &amp; Updates
                  </Link>
                  <Link to="/contact" className="btn btn-primary btn-sm">
                    Enquire with Branch
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── PAST PROGRAMS ────────────────────────────────────── */}
      {showPast && (
        <section id="past" className="section section--white programs-lifecycle-section" aria-labelledby="past-programs-heading">
          <div className="container">
            <div className="programs-section-head">
              <div>
                <span className="eyebrow">Institutional Archive</span>
                <h2 id="past-programs-heading" className="heading-xl reveal">Past Programs</h2>
                <p className="programs-section-sub">
                  Completed flagship conclaves, academic events, and archived program portals from IMA Parippally.
                </p>
              </div>
              <span className="badge badge--past">
                {pastPrograms.length} Archived
              </span>
            </div>

            {pastFeatured.length > 0 && (
              <div className="past-featured-list">
                {pastFeatured.map(p => (
                  <PastFeaturedShowcase key={p.id} program={p} />
                ))}
              </div>
            )}

            {pastStandard.length > 0 && (
              <div className="programs-grid reveal" style={{ marginTop: pastFeatured.length > 0 ? 'var(--space-2xl)' : 0 }}>
                {pastStandard.map(p => (
                  <ProgramCard key={p.id} program={p} />
                ))}
              </div>
            )}

            {pastPrograms.length === 0 && (
              <div className="programs-empty-card reveal">
                <div className="programs-empty-card__icon" aria-hidden="true">📚</div>
                <div className="programs-empty-card__body">
                  <h3>No Past Programs Archived Yet</h3>
                  <p>Completed programs and archived portals will be listed here.</p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

    </main>
  );
}
