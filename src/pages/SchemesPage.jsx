import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SchemeModal from '../components/SchemeModal';
import schemes, { IMA_KERALA_SCHEMES_URL } from '../data/schemes';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../utils/usePageMeta';
import './SchemesPage.css';

export default function SchemesPage() {
  usePageMeta({
    title: 'IMA Kerala Schemes & Welfare Programmes | IMA Parippally',
    description:
      'Explore all official IMA Kerala State schemes and welfare initiatives — Social Security, Professional Protection, Health, Family Welfare, and more.',
    canonicalPath: '/schemes',
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedScheme, setSelectedScheme] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(schemes.map((s) => s.category).filter(Boolean)));
    return ['All', ...unique];
  }, []);

  const filteredSchemes = useMemo(() => {
    if (activeCategory === 'All') return schemes;
    return schemes.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  return (
    <main id="main-content">
      <section className="page-hero" aria-label="Schemes page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">IMA Kerala State Welfare</span>
          <h1>IMA Kerala Schemes</h1>
          <p>
            Official welfare, social security, professional protection, and institutional schemes offered through IMA Kerala State.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="schemes-intro">
            <div className="schemes-intro__text">
              <span className="section-eyebrow">18 Verified State Schemes</span>
              <h2 className="section-heading">All IMA Kerala State Schemes</h2>
              <p className="schemes-intro__desc">
                Select any scheme card below to read its full overview, eligibility, fee structure, benefits, contact details, and official documents, or click <strong>Learn More</strong> to visit the official IMA Kerala Schemes portal.
              </p>
            </div>
            <a
              href={IMA_KERALA_SCHEMES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visit IMA Kerala Schemes ↗
            </a>
          </div>

          <div className="schemes-filter" role="tablist" aria-label="Filter schemes by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`schemes-filter__tab${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
                {cat === 'All' && <span className="schemes-filter__count">{schemes.length}</span>}
              </button>
            ))}
          </div>

          <div className="schemes-grid">
            {filteredSchemes.map((scheme) => (
              <article key={scheme.id} className="scheme-card">
                <div className="scheme-card__top">
                  <span className="scheme-card__category">{scheme.category}</span>
                  <h3 className="scheme-card__title">
                    <button
                      type="button"
                      className="scheme-card__title-btn"
                      onClick={() => setSelectedScheme(scheme)}
                    >
                      {scheme.title}
                    </button>
                  </h3>
                  <p className="scheme-card__brief">{scheme.shortBrief}</p>
                </div>

                <div className="scheme-card__actions">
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

      <section className="section section--ivory">
        <div className="container">
          <div className="schemes-enquiry">
            <div>
              <h2 className="schemes-enquiry__heading">Need Help Enrolling in an IMA Scheme?</h2>
              <p className="schemes-enquiry__desc">
                IMA Parippally members can reach out to the branch office for guidance on scheme enrolment, documents, or state coordination.
              </p>
            </div>
            <div className="schemes-enquiry__actions">
              <Link to="/contact" className="btn btn-primary">
                Contact IMA Parippally
              </Link>
              <a
                href={siteConfig.keralaState.schemesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Open IMA Kerala Portal ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <SchemeModal scheme={selectedScheme} onClose={() => setSelectedScheme(null)} />
    </main>
  );
}
