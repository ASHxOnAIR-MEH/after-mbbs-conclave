import React, { useEffect } from 'react';
import { IMA_KERALA_SCHEMES_URL } from '../data/schemes';
import './SchemeModal.css';

export default function SchemeModal({ scheme, onClose }) {
  useEffect(() => {
    if (!scheme) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [scheme, onClose]);

  if (!scheme) return null;

  return (
    <div
      className="scheme-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      onClick={onClose}
    >
      <div className="scheme-modal" onClick={(e) => e.stopPropagation()}>
        <div className="scheme-modal__header">
          <div className="scheme-modal__header-text">
            {scheme.category && (
              <span className="scheme-modal__badge">{scheme.category}</span>
            )}
            <h2 id="scheme-modal-title" className="scheme-modal__title">
              {scheme.title}
            </h2>
            {scheme.shortBrief && (
              <p className="scheme-modal__brief">{scheme.shortBrief}</p>
            )}
          </div>
          <button
            type="button"
            className="scheme-modal__close"
            onClick={onClose}
            aria-label="Close scheme details"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="scheme-modal__body">
          {scheme.description && (
            <div className="scheme-modal__section">
              <h3 className="scheme-modal__section-title">Overview</h3>
              <p className="scheme-modal__text">{scheme.description}</p>
            </div>
          )}

          {scheme.eligibility && (
            <div className="scheme-modal__section">
              <h3 className="scheme-modal__section-title">Eligibility</h3>
              <p className="scheme-modal__text">{scheme.eligibility}</p>
            </div>
          )}

          {Array.isArray(scheme.benefits) && scheme.benefits.length > 0 && (
            <div className="scheme-modal__section">
              <h3 className="scheme-modal__section-title">Key Benefits &amp; Features</h3>
              <ul className="scheme-modal__list">
                {scheme.benefits.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(scheme.fees) && scheme.fees.length > 0 && (
            <div className="scheme-modal__section">
              <h3 className="scheme-modal__section-title">Fee / Contribution Structure</h3>
              <ul className="scheme-modal__list scheme-modal__list--fees">
                {scheme.fees.map((fee, idx) => (
                  <li key={idx}>{fee}</li>
                ))}
              </ul>
            </div>
          )}

          {scheme.contact && (
            <div className="scheme-modal__section scheme-modal__contact-box">
              <h3 className="scheme-modal__section-title">Official Contact (IMA Kerala State)</h3>
              <p className="scheme-modal__text">{scheme.contact}</p>
            </div>
          )}

          {Array.isArray(scheme.documents) && scheme.documents.length > 0 && (
            <div className="scheme-modal__section">
              <h3 className="scheme-modal__section-title">Official Documents &amp; Forms</h3>
              <div className="scheme-modal__docs">
                {scheme.documents.map((doc, idx) => (
                  <a
                    key={idx}
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scheme-modal__doc-link"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <span>{doc.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="scheme-modal__footer">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
          <a
            href={scheme.externalLink || IMA_KERALA_SCHEMES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            Learn More on IMA Kerala ↗
          </a>
        </div>
      </div>
    </div>
  );
}
