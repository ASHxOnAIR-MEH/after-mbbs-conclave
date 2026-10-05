import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import officeBearers from '../data/officeBearers';
import usePageMeta from '../utils/usePageMeta';
import './LeadershipPage.css';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    ref.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

function ProfileCard({ bearer, index }) {
  const hasData = bearer.name && bearer.name.trim().length > 0;

  return (
    <div className={`profile-card reveal reveal-delay-${(index % 3) + 1}`}>
      <div className="profile-card__photo">
        {bearer.photo ? (
          <img
            src={bearer.photo}
            alt={`${bearer.name} — ${bearer.designation}`}
            loading="lazy"
          />
        ) : (
          <div className="profile-card__photo-placeholder" aria-label="Photo to be added">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
        )}
      </div>
      <div className="profile-card__body">
        <div className="profile-card__designation">{bearer.designation}</div>
        <h3 className="profile-card__name">
          {hasData ? `Dr. ${bearer.name}` : <span className="profile-card__tbd">Official Announcement Awaited</span>}
        </h3>
        {bearer.bio && <p className="profile-card__bio">{bearer.bio}</p>}
      </div>
    </div>
  );
}

export default function LeadershipPage() {
  const ref = useReveal();
  const coreGroup = officeBearers.filter(ob => ob.group === 'core' && ob.active);
  const execGroup = officeBearers.filter(ob => ob.group === 'executive' && ob.active);

  usePageMeta({
    title: 'Leadership & Office Bearers | IMA Parippally Branch',
    description:
      'Meet the elected leadership and office bearers of IMA Parippally Branch, Kerala.',
    canonicalPath: '/leadership',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Leadership page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Office Bearers</span>
          <h1>Leadership</h1>
          <p>
            The elected office bearers of IMA Parippally Branch, 2026.
            Committed to medical excellence, professional welfare and community service.
          </p>
        </div>
      </section>

      {/* Core Office Bearers */}
      <section className="section section--ivory" aria-labelledby="core-bearers-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">2026 Office Bearers</span>
            <h2 id="core-bearers-heading" className="heading-xl reveal">
              Core Executive Committee
            </h2>
            <p className="lead reveal reveal-delay-1">
              The official elected leadership of IMA Parippally Branch for the current term.
            </p>
            <div className="divider divider--center reveal reveal-delay-2" />
          </header>

          {coreGroup.length > 0 ? (
            <div className="profile-grid">
              {coreGroup.map((bearer, i) => (
                <ProfileCard key={bearer.id} bearer={bearer} index={i} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">👥</div>
              <h3>Official Roster Coming Soon</h3>
              <p>
                The official 2026 IMA Parippally leadership roster will be published here
                once the verified list of office bearers is provided.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Executive Committee */}
      {execGroup.length > 0 && (
        <section className="section section--white" aria-labelledby="exec-committee-heading">
          <div className="container">
            <header className="section-header section-header--center">
              <span className="eyebrow">Executive Committee</span>
              <h2 id="exec-committee-heading" className="heading-xl reveal">
                Executive Committee Members
              </h2>
              <div className="divider divider--center reveal reveal-delay-1" />
            </header>
            <div className="profile-grid">
              {execGroup.map((bearer, i) => (
                <ProfileCard key={bearer.id} bearer={bearer} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About IMA Leadership */}
      <section className="section section--green leadership-about" aria-label="About IMA leadership">
        <div className="container">
          <div className="leadership-about__inner">
            <div className="leadership-about__text reveal">
              <span className="eyebrow eyebrow--light">About the Position</span>
              <h2 className="heading-xl text-light" style={{ marginTop: '8px', marginBottom: '20px' }}>
                Elected Leadership
              </h2>
              <p style={{ color: 'rgba(247,245,239,0.78)', lineHeight: '1.75', marginBottom: '16px' }}>
                The office bearers of IMA Parippally are elected by the general body of members
                as per the IMA constitution. They serve a one-year term and are responsible for
                the professional activities, welfare initiatives and institutional governance
                of the branch.
              </p>
              <p style={{ color: 'rgba(247,245,239,0.78)', lineHeight: '1.75' }}>
                The executive committee provides strategic direction and oversight for all branch
                activities, programmes and member services.
              </p>
            </div>
            <div className="leadership-about__cta reveal reveal-delay-1">
              <div className="leadership-cta-card">
                <h3>Become Part of the Community</h3>
                <p>Join IMA Parippally to be part of the medical community and participate in branch activities.</p>
                <Link to="/membership" className="btn btn-gold btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                  Join IMA
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
