import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import schemes from '../data/schemes';
import usePageMeta from '../utils/usePageMeta';
import './SchemesPage.css';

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

const schemeCategories = [
  {
    icon: '🛡️',
    title: 'Professional Protection',
    description: 'Legal and professional protection schemes for IMA members facing professional challenges.',
  },
  {
    icon: '🏦',
    title: 'Social Security',
    description: 'Financial security and social welfare benefits for members and their families.',
  },
  {
    icon: '🏥',
    title: 'Health Scheme',
    description: 'Health insurance and medical coverage programmes for IMA members.',
  },
  {
    icon: '♿',
    title: 'Disability Support',
    description: 'Professional disability support and assistance schemes for members in need.',
  },
];

export default function SchemesPage() {
  const ref = useReveal();
  const hasSchemes = schemes.length > 0;

  usePageMeta({
    title: 'Official Schemes & Member Welfare | IMA Parippally',
    description:
      'Information on official Indian Medical Association schemes, professional protection, social security, and member welfare services.',
    canonicalPath: '/schemes',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Schemes page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Member Services</span>
          <h1>Schemes & Member Services</h1>
          <p>
            Official welfare and professional schemes available to members of the
            Indian Medical Association.
          </p>
        </div>
      </section>

      {/* Scheme Categories Overview */}
      <section className="section section--ivory" aria-labelledby="scheme-categories-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Official IMA Schemes</span>
            <h2 id="scheme-categories-heading" className="heading-xl reveal">IMA Member Schemes</h2>
            <p className="lead reveal reveal-delay-1">
              As an IMA member, you are eligible for a range of welfare and professional
              schemes. The following categories represent the types of official IMA schemes
              available to members.
            </p>
            <div className="divider divider--center reveal reveal-delay-2" />
          </header>

          <div className="grid-4 scheme-categories-grid">
            {schemeCategories.map((cat, i) => (
              <div key={cat.title} className={`scheme-category-card reveal reveal-delay-${(i % 4) + 1}`}>
                <div className="scheme-category-card__icon" aria-hidden="true">{cat.icon}</div>
                <h3 className="scheme-category-card__title">{cat.title}</h3>
                <p className="scheme-category-card__desc">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specific Schemes */}
      <section className="section section--white" aria-labelledby="all-schemes-heading">
        <div className="container">
          <header className="section-header section-header--center">
            <span className="eyebrow">Scheme Details</span>
            <h2 id="all-schemes-heading" className="heading-xl reveal">Official Scheme Information</h2>
            <div className="divider divider--center reveal reveal-delay-1" />
          </header>

          {hasSchemes ? (
            <div className="schemes-list reveal">
              {schemes.map(scheme => (
                <article key={scheme.id} className="scheme-detail-card">
                  <div className="scheme-detail-card__header">
                    <span className="badge badge--green">{scheme.category}</span>
                    <h3 className="scheme-detail-card__title">{scheme.title}</h3>
                  </div>
                  <p className="scheme-detail-card__desc">{scheme.description}</p>
                  {scheme.eligibility && (
                    <div className="scheme-detail-card__section">
                      <h4>Eligibility</h4>
                      <p>{scheme.eligibility}</p>
                    </div>
                  )}
                  {scheme.benefits && scheme.benefits.length > 0 && (
                    <div className="scheme-detail-card__section">
                      <h4>Benefits</h4>
                      <ul className="scheme-benefits-list">
                        {scheme.benefits.map(b => <li key={b}>{b}</li>)}
                      </ul>
                    </div>
                  )}
                  {scheme.externalLink && (
                    <a
                      href={scheme.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: '16px' }}
                    >
                      Learn More
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">📋</div>
              <h3>Scheme Information Coming Soon</h3>
              <p>
                Detailed information about the official IMA Kerala and IMA national schemes
                available to IMA Parippally members will be published here once verified
                details are provided.
              </p>
              <p style={{ marginTop: '12px', color: 'var(--gray-mid)', fontSize: '0.875rem' }}>
                For current scheme information, please contact IMA Parippally directly.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Enquiry */}
      <section className="section section--green-bg schemes-enquiry">
        <div className="container">
          <div className="schemes-enquiry__inner reveal">
            <div>
              <h2 className="schemes-enquiry__heading">Enquire About IMA Schemes</h2>
              <p className="schemes-enquiry__text">
                For accurate and up-to-date information about membership schemes and benefits,
                contact IMA Parippally or refer to the official IMA India / IMA Kerala resources.
              </p>
            </div>
            <div className="schemes-enquiry__actions">
              <a href="tel:+918281980653" className="btn btn-primary btn-lg">
                Call IMA Parippally
              </a>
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
