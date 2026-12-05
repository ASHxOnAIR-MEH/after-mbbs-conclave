import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Images } from 'lucide-react';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../utils/usePageMeta';
import './GalleryPage.css';

const galleryItems = [
  {
    id: 'gal-1',
    title: 'Mentorship & Medical Education',
    caption: 'Empowering future doctors in the new era — senior clinicians mentoring medical students and young doctors.',
    image: '/images/ima-parippally-hero-doctors.jpg',
    tag: 'IMA Parippally',
  },
  {
    id: 'gal-2',
    title: 'LinkedIn for Doctors',
    caption: 'Upcoming online programme starting 10 December 2026 — profile optimisation and medical career networking.',
    image: '/images/linkedin-for-doctors.jpg',
    tag: 'Upcoming Programme',
    to: '/programs/linkedin-for-doctors',
  },
  {
    id: 'gal-3',
    title: 'Career After MBBS – Exploring Hidden Treasures',
    caption: 'Flagship National Medical Career Conclave (24–26 September 2026) at Chakolas Pavilion, Kochi in association with HOSPEX.',
    image: '/images/career-after-mbbs-banner.png',
    tag: 'Past Program Archive',
    to: '/programs/career-after-mbbs',
  },
  {
    id: 'gal-4',
    title: 'Career After MBBS Official Poster',
    caption: 'Three-day career-focused platform for MBBS students, interns, PG aspirants, and young doctors.',
    image: '/images/career-after-mbbs-poster.jpg',
    tag: 'Conclave 2026',
    to: '/programs/career-after-mbbs',
  },
];

export default function GalleryPage() {
  usePageMeta({
    title: 'Gallery | IMA Parippally Branch, Kerala',
    description:
      'Visual archive of programmes, conclaves, and initiatives of IMA Parippally Branch, along with IMA Kerala State Photo Gallery.',
    canonicalPath: '/gallery',
  });

  return (
    <main id="main-content">
      <section className="page-hero" aria-label="Gallery page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Visual Archive</span>
          <h1>Gallery</h1>
          <p>
            Highlights from IMA Parippally programmes, conclaves, and medical community initiatives.
          </p>
        </div>
      </section>

      <section className="section section--ivory" aria-labelledby="gallery-grid-heading">
        <div className="container">
          <div className="gallery-top-bar">
            <div>
              <span className="eyebrow">IMA Parippally</span>
              <h2 id="gallery-grid-heading" className="heading-lg">Programme &amp; Branch Highlights</h2>
            </div>
            <a
              href={siteConfig.keralaState.galleryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Images size={16} aria-hidden="true" />
              <span>IMA Kerala State Gallery</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="gallery-grid">
            {galleryItems.map(item => (
              <article key={item.id} className="gallery-card">
                <div className="gallery-card__img-wrap">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="gallery-card__img"
                    loading="lazy"
                  />
                  <span className="gallery-card__tag">{item.tag}</span>
                </div>
                <div className="gallery-card__body">
                  <h3 className="gallery-card__title">{item.title}</h3>
                  <p className="gallery-card__caption">{item.caption}</p>
                  {item.to && (
                    <Link to={item.to} className="gallery-card__link">
                      Explore Programme →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
