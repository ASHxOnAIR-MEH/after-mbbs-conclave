import React, { useEffect, useRef } from 'react';
import resources from '../data/resources';
import usePageMeta from '../utils/usePageMeta';
import './ResourcesPage.css';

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

function fileTypeIcon(type) {
  switch (type?.toUpperCase()) {
    case 'PDF': return '📄';
    case 'FORM': return '📋';
    case 'CIRCULAR': return '📌';
    case 'NOTICE': return '📢';
    default: return '📎';
  }
}

export default function ResourcesPage() {
  const ref = useReveal();
  const hasResources = resources.length > 0;

  usePageMeta({
    title: 'Resources & Downloads | IMA Parippally Branch',
    description:
      'Official circulars, documents, forms, and publication downloads from IMA Parippally Branch, Kerala.',
    canonicalPath: '/resources',
  });

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Resources page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Official Documents</span>
          <h1>Resources & Downloads</h1>
          <p>
            Official documents, forms, circulars and resources from IMA Parippally Branch.
          </p>
        </div>
      </section>

      {/* Resources */}
      <section className="section section--ivory" aria-labelledby="resources-heading">
        <div className="container">
          <header className="section-header section-header--left">
            <span className="eyebrow">Available Documents</span>
            <h2 id="resources-heading" className="heading-xl reveal">Official Resources</h2>
            <div className="divider reveal reveal-delay-1" />
          </header>

          {hasResources ? (
            <div className="resources-list reveal">
              {resources.map(res => (
                <article key={res.id} className="resource-card">
                  <div className="resource-card__icon" aria-hidden="true">
                    {fileTypeIcon(res.type)}
                  </div>
                  <div className="resource-card__body">
                    <div className="resource-card__meta">
                      <span className="badge badge--green">{res.type}</span>
                      {res.category && <span className="badge badge--gold">{res.category}</span>}
                      {res.date && (
                        <time className="resource-card__date" dateTime={res.date}>{res.date}</time>
                      )}
                    </div>
                    <h3 className="resource-card__title">{res.title}</h3>
                    {res.description && (
                      <p className="resource-card__desc">{res.description}</p>
                    )}
                  </div>
                  <div className="resource-card__action">
                    <a
                      href={res.fileUrl}
                      download
                      className="btn btn-primary btn-sm"
                      aria-label={`Download ${res.title}`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                      Download
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state reveal">
              <div className="empty-state__icon" aria-hidden="true">📁</div>
              <h3>Documents Coming Soon</h3>
              <p>
                Official forms, circulars, membership documents and programme materials
                from IMA Parippally will be available here.
              </p>
              <p style={{ marginTop: '12px', color: 'var(--gray-mid)', fontSize: '0.875rem' }}>
                For documents and resources, please contact IMA Parippally directly.
              </p>
            </div>
          )}
        </div>
      </section>

    </main>
  );
}
