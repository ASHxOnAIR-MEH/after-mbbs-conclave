import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../utils/usePageMeta';
import './MembershipPage.css';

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

const benefits = [
  {
    icon: '🤝',
    title: 'Professional Community',
    description: 'Join a respected community of medical professionals. Build relationships, exchange knowledge and support each other as colleagues.',
  },
  {
    icon: '🎓',
    title: 'Continuing Medical Education',
    description: 'Access regular CME programmes, academic seminars, workshops and lectures to stay current with advances in medicine.',
  },
  {
    icon: '🛡️',
    title: 'Professional Welfare Schemes',
    description: 'Benefit from professional protection, social security and welfare schemes offered to IMA members.',
  },
  {
    icon: '🌱',
    title: 'Career Development',
    description: 'Participate in career development initiatives, mentoring programmes and professional growth opportunities.',
  },
  {
    icon: '🌍',
    title: 'National Network',
    description: 'Become part of the Indian Medical Association\'s national network — the largest voluntary organisation of doctors in India.',
  },
  {
    icon: '🏥',
    title: 'Community Service',
    description: 'Participate in meaningful community health initiatives, public health camps and social service activities.',
  },
  {
    icon: '📣',
    title: 'Professional Advocacy',
    description: 'Benefit from collective representation and professional advocacy at local, state and national levels.',
  },
  {
    icon: '🔬',
    title: 'Academic Activities',
    description: 'Engage in research, academic collaborations and innovative healthcare initiatives through IMA\'s national platform.',
  },
];

export default function MembershipPage() {
  const ref = useReveal();
  const hasMembershipUrl = siteConfig.membershipUrl && siteConfig.membershipUrl.trim().length > 0;

  usePageMeta({
    title: 'Membership & Why Join | IMA Parippally Branch',
    description:
      'Discover the benefits of joining IMA Parippally Branch. Connect with medical peers, access CME opportunities, and participate in doctor welfare schemes.',
    canonicalPath: '/membership',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Membership page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Join the Association</span>
          <h1>Membership</h1>
          <p>
            Become a member of the Indian Medical Association Parippally Branch
            and be part of a community dedicated to medical excellence and professional solidarity.
          </p>
        </div>
      </section>

      {/* Why Join */}
      <section className="section section--ivory" aria-labelledby="why-join-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Benefits of Membership</span>
            <h2 id="why-join-heading" className="heading-xl reveal">Why Join IMA Parippally?</h2>
            <p className="lead reveal reveal-delay-1">
              IMA membership connects you with the medical profession's most respected professional community — at local, state and national levels.
            </p>
            <div className="divider divider--center reveal reveal-delay-2" />
          </header>

          <div className="membership-benefits-grid">
            {benefits.map((b, i) => (
              <div key={b.title} className={`benefit-card reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="benefit-card__icon" aria-hidden="true">{b.icon}</div>
                <h3 className="benefit-card__title">{b.title}</h3>
                <p className="benefit-card__desc">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join IMA */}
      <section className="section section--green" aria-labelledby="join-ima-heading">
        <div className="container">
          <div className="join-ima-block">
            <div className="join-ima-block__text reveal">
              <span className="eyebrow eyebrow--light">Membership Application</span>
              <h2 id="join-ima-heading" className="heading-xl text-light" style={{ marginTop: '8px', marginBottom: '20px' }}>
                Join IMA Parippally
              </h2>
              <p style={{ color: 'rgba(247,245,239,0.78)', lineHeight: '1.75', marginBottom: '16px' }}>
                To join the Indian Medical Association Parippally Branch, please follow
                the official IMA membership process. Membership is open to registered
                medical practitioners holding a recognised medical degree (MBBS or equivalent).
              </p>
              <p style={{ color: 'rgba(247,245,239,0.78)', lineHeight: '1.75', marginBottom: '24px' }}>
                For information about membership eligibility, fees and the application
                process, please contact IMA Parippally directly or refer to the official
                IMA Kerala membership portal.
              </p>

              <div className="join-ima-block__actions">
                {hasMembershipUrl ? (
                  <a
                    href={siteConfig.membershipUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-lg"
                  >
                    Apply for Membership
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                ) : (
                  <a href={siteConfig.phoneLink} className="btn btn-gold btn-lg">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                    Call IMA Parippally
                  </a>
                )}
                <Link to="/contact" className="btn btn-ghost">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="join-ima-block__card reveal reveal-delay-2">
              <div className="membership-info-card">
                <div className="membership-info-card__header">
                  <img
                    src="/images/ima-logo.png"
                    alt="IMA Parippally"
                    width="52"
                    height="52"
                    style={{ objectFit: 'contain' }}
                  />
                  <div>
                    <strong>IMA Parippally</strong>
                    <span>Indian Medical Association</span>
                  </div>
                </div>
                <div className="membership-info-card__divider" />
                <h4>Membership Enquiries</h4>
                <p>Contact us for membership information, eligibility and the application process.</p>
                <a href={siteConfig.phoneLink} className="membership-info-card__phone">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
