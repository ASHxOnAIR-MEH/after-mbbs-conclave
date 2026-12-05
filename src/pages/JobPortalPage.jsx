import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Briefcase, FileText, ArrowRight } from 'lucide-react';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../utils/usePageMeta';
import './JobPortalPage.css';

export default function JobPortalPage() {
  usePageMeta({
    title: 'Job Portal & IMA Kerala Employment Bureau | IMA Parippally',
    description:
      'Access IMA Kerala Employment Bureau (PEPS) job opportunities in various hospitals, placement notices, and medical career programmes.',
    canonicalPath: '/job-portal',
  });

  return (
    <main id="main-content">
      <section className="page-hero" aria-label="Job Portal page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Career &amp; Placements</span>
          <h1>Job Portal</h1>
          <p>
            Official doctor placement resources from the IMA Kerala Employment Bureau (PEPS)
            and IMA Parippally career programmes.
          </p>
        </div>
      </section>

      <section className="section section--ivory" aria-labelledby="employment-bureau-heading">
        <div className="container">
          <div className="job-portal-layout">
            {/* Primary Employment Notice Card */}
            <article className="job-hero-card">
              <div className="job-hero-card__badge">
                <Briefcase size={15} aria-hidden="true" />
                <span>IMA Kerala Employment Bureau (PEPS)</span>
              </div>
              <h2 id="employment-bureau-heading" className="heading-lg">
                Job Opportunities in Various Hospitals
              </h2>
              <p className="job-hero-card__desc">
                Operated under the Professional Equipment &amp; Employment Protection Scheme (PEPS) of
                IMA Kerala State Branch, the Employment Bureau connects Junior Doctors, Retired Doctors,
                Specialists, and Super Specialists with verified hospital vacancies across Kerala, while
                supporting salary standardization.
              </p>

              <div className="job-hero-card__actions">
                <a
                  href={siteConfig.keralaState.employmentNoticePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  <FileText size={17} aria-hidden="true" />
                  <span>Open Official Employment Notice (PDF)</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.keralaState.pepsPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>PEPS Scheme Prospectus (PDF)</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.keralaState.homeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Visit IMA Kerala Portal</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Related Career Programmes by IMA Parippally */}
            <aside className="job-side-card">
              <span className="eyebrow">Career Support</span>
              <h3>IMA Parippally Career Programmes</h3>
              <p>
                Prepare your profile and explore clinical, non-clinical, and global career opportunities.
              </p>

              <div className="job-side-links">
                <Link to="/programs/linkedin-for-doctors" className="job-side-link">
                  <div>
                    <span className="job-side-link__tag">Upcoming · Starts 10 Dec 2026</span>
                    <strong>LinkedIn for Doctors</strong>
                    <span>Profile optimisation &amp; job hunting in Kerala and abroad</span>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>

                <Link to="/programs/career-after-mbbs" className="job-side-link">
                  <div>
                    <span className="job-side-link__tag">Past Program Archive</span>
                    <strong>Career After MBBS</strong>
                    <span>Exploring Hidden Treasures — global &amp; alternative pathways</span>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
