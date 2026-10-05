import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../utils/usePageMeta';
import './AboutPage.css';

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

const pillars = [
  {
    icon: '🎯',
    title: 'Vision',
    description:
      'To be the foremost professional medical association in the region — advancing medical standards, supporting doctor welfare and contributing meaningfully to community health and public wellbeing.',
  },
  {
    icon: '📌',
    title: 'Mission',
    description:
      'To unite medical professionals under a common platform of excellence, to advocate for the healthcare community, to promote continuing medical education and to serve the broader public through active health initiatives.',
  },
];

const activities = [
  {
    icon: '🎓',
    title: 'Continuing Medical Education',
    description:
      'Regular CME programmes, academic seminars and workshops to keep members updated with the latest developments in medical science and practice.',
  },
  {
    icon: '👥',
    title: 'Professional Development',
    description:
      'Career development initiatives, mentoring programmes and skill-building workshops for medical professionals at all stages of their careers.',
  },
  {
    icon: '🌱',
    title: 'Community Health',
    description:
      'Public health camps, awareness drives and community health initiatives serving the people of Parippally and surrounding areas.',
  },
  {
    icon: '🤝',
    title: 'Doctor Welfare',
    description:
      'Social security, professional protection schemes and peer support systems to safeguard the welfare of doctors and their families.',
  },
  {
    icon: '🔬',
    title: 'Medical Innovation',
    description:
      'Encouraging research, innovation and entrepreneurship among members to advance healthcare delivery and medical practice.',
  },
  {
    icon: '📣',
    title: 'Professional Advocacy',
    description:
      'Representing the interests of medical professionals in policy, media and public discourse to protect and advance the medical community.',
  },
];

export default function AboutPage() {
  const ref = useReveal();

  usePageMeta({
    title: 'About IMA Parippally | Indian Medical Association, Kerala',
    description:
      'Learn about the Indian Medical Association (IMA) Parippally Branch, Kerala — our mission, vision, history, and commitment to medical excellence.',
    canonicalPath: '/about',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="About page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">About</span>
          <h1>About IMA Parippally</h1>
          <p>
            The Indian Medical Association Parippally Branch is a professional medical association
            committed to advancing healthcare, supporting doctors and serving the community.
          </p>
        </div>
      </section>

      {/* About Overview */}
      <section className="section section--ivory" aria-labelledby="about-overview-heading">
        <div className="container">
          <div className="about-overview">
            <div className="about-overview__text">
              <span className="eyebrow">Who We Are</span>
              <h2 id="about-overview-heading" className="heading-xl reveal">
                Indian Medical Association<br />Parippally Branch, Kerala
              </h2>
              <div className="divider reveal reveal-delay-1" />
              <div className="about-overview__body reveal reveal-delay-2">
                <p>
                  The Indian Medical Association (IMA) is the apex body of doctors of modern
                  scientific system of medicine in India. The Parippally Branch is an active
                  constituent of IMA Kerala, bringing together medical professionals from
                  Parippally and the surrounding region under a unified professional platform.
                </p>
                <p>
                  As an institutional member of the largest voluntary organisation of doctors
                  in India, IMA Parippally upholds the principles of medical ethics, professional
                  solidarity and public service.
                </p>
                <p>
                  The branch is committed to strengthening the medical profession, advancing
                  continuing education, protecting doctor welfare and contributing actively to
                  community health.
                </p>
              </div>
            </div>
            <div className="about-overview__card reveal reveal-delay-2">
              <div className="about-info-card">
                <div className="about-info-card__logo">
                  <img
                    src="/images/ima-logo.png"
                    alt="IMA Parippally Official Logo"
                    width="80"
                    height="80"
                  />
                </div>
                <h3>IMA Parippally</h3>
                <p className="about-info-card__full">Indian Medical Association</p>
                <p className="about-info-card__branch">Parippally Branch, Kerala</p>
                <div className="about-info-card__divider" />
                <div className="about-info-card__meta">
                  <div className="about-info-card__meta-item">
                    <span className="about-info-card__meta-label">Affiliated to</span>
                    <span className="about-info-card__meta-value">IMA Kerala State Branch</span>
                  </div>
                  <div className="about-info-card__meta-item">
                    <span className="about-info-card__meta-label">Domain</span>
                    <span className="about-info-card__meta-value">imaparippally.org</span>
                  </div>
                  <div className="about-info-card__meta-item">
                    <span className="about-info-card__meta-label">Phone</span>
                    <a href="tel:+918281980653" className="about-info-card__meta-value about-info-card__phone">
                      +91 82819 80653
                    </a>
                  </div>
                </div>
                <Link to="/membership" className="btn btn-primary" style={{ marginTop: '24px', width: '100%', justifyContent: 'center' }}>
                  Join IMA
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="section section--white" aria-labelledby="history-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Our History</span>
            <h2 id="history-heading" className="heading-xl reveal">History of IMA Parippally</h2>
            <div className="divider divider--center reveal reveal-delay-1" />
          </header>
          <div className="about-history reveal reveal-delay-2">
            <div className="about-history__placeholder">
              <div className="placeholder-icon" aria-hidden="true">📜</div>
              <h3>Official Historical Information</h3>
              <p>
                The history of IMA Parippally Branch will be published here once
                officially verified information is provided. This section is reserved
                for the authenticated institutional history of the branch.
              </p>
              <p className="placeholder-note">
                Content placeholder — to be updated with official historical information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section section--green" aria-labelledby="vision-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow eyebrow--light">Direction</span>
            <h2 id="vision-heading" className="heading-xl text-light reveal">
              Vision & Mission
            </h2>
            <div className="divider divider--center reveal reveal-delay-1" style={{ background: 'var(--gold)' }} />
          </header>
          <div className="grid-2 vision-grid">
            {pillars.map((p, i) => (
              <div key={p.title} className={`vision-card reveal reveal-delay-${i + 1}`}>
                <div className="vision-card__icon" aria-hidden="true">{p.icon}</div>
                <h3 className="vision-card__title">{p.title}</h3>
                <p className="vision-card__desc">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="section section--ivory" aria-labelledby="activities-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">What We Do</span>
            <h2 id="activities-heading" className="heading-xl reveal">Professional Activities</h2>
            <p className="lead reveal reveal-delay-1">
              IMA Parippally engages in a wide range of professional, educational and community activities throughout the year.
            </p>
            <div className="divider divider--center reveal reveal-delay-2" />
          </header>
          <div className="grid-3 activities-grid">
            {activities.map((a, i) => (
              <div key={a.title} className={`activity-card reveal reveal-delay-${(i % 3) + 1}`}>
                <div className="activity-card__icon" aria-hidden="true">{a.icon}</div>
                <h3 className="activity-card__title">{a.title}</h3>
                <p className="activity-card__desc">{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="section section--green-bg about-cta">
        <div className="container">
          <div className="about-cta__inner reveal">
            <h2 className="about-cta__heading">Become a Member of IMA Parippally</h2>
            <p className="about-cta__sub">
              Join a community of dedicated medical professionals committed to excellence, welfare and service.
            </p>
            <div className="about-cta__actions">
              <Link to="/membership" className="btn btn-primary btn-lg">
                Join IMA Today
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
