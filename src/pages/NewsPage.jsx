import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import news from '../data/news';
import usePageMeta from '../utils/usePageMeta';
import './NewsPage.css';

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

const CATEGORIES = [
  'All',
  'Announcements',
  'Programs',
  'Academic',
  'CME',
  'Community',
  'Member Updates',
  'Public Health',
];

function NewsCard({ item }) {
  return (
    <article className="news-card card">
      {item.image && (
        <div className="news-card__image-wrap">
          <img
            src={item.image}
            alt={item.title}
            className="news-card__image"
            loading="lazy"
          />
        </div>
      )}
      <div className="news-card__body">
        <div className="news-card__meta">
          <span className="badge badge--green">{item.category}</span>
          {item.date && (
            <time className="news-card__date" dateTime={item.date}>
              {new Date(item.date).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}
            </time>
          )}
        </div>
        <h3 className="news-card__title">{item.title}</h3>
        <p className="news-card__summary">{item.summary}</p>
        {item.link && (
          <div style={{ marginTop: '16px' }}>
            <Link to={item.link} className="btn btn-primary btn-sm">
              Read More →
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

export default function NewsPage() {
  const ref = useReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All'
    ? news
    : news.filter(n => n.category === activeCategory);

  usePageMeta({
    title: 'News & Updates | IMA Parippally Branch',
    description:
      'Latest announcements, academic events, CME circulars, and community updates from IMA Parippally Branch, Kerala.',
    canonicalPath: '/news',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="News page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Stay Informed</span>
          <h1>News & Updates</h1>
          <p>
            Announcements, programme updates, CME notices and news from
            IMA Parippally Branch.
          </p>
        </div>
      </section>

      {/* News Content */}
      <section className="section section--ivory" aria-labelledby="news-heading">
        <div className="container">
          {/* Filters */}
          <div className="news-filters" role="group" aria-label="Filter news by category">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <h2 id="news-heading" className="visually-hidden">News and Updates</h2>

          {filtered.length > 0 ? (
            <div className="news-grid">
              {filtered.map(item => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state__icon" aria-hidden="true">📰</div>
              <h3>No Updates Yet</h3>
              <p>
                News, announcements and updates from IMA Parippally will appear here.
                Check back for the latest information from the branch.
              </p>
              <a
                href="https://www.instagram.com/imaparippally/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ marginTop: '24px' }}
              >
                Follow Us on Instagram
              </a>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
