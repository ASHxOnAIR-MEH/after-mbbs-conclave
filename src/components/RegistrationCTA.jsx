import React from 'react';
import './RegistrationCTA.css';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

export default function RegistrationCTA({ setCurrentPage }) {
  return (
    <section className="section reg-cta-section" aria-label="Your Future. Your Choice.">
      <div className="container">
        <div className="reg-cta-card">
          <p className="reg-cta-eyebrow">Conclave 2026 · Past Program Archive</p>
          <h2 className="reg-cta-title">Your Future. <span>Your Choice.</span></h2>
          <p className="reg-cta-desc">
            The right guidance today can shape your medical career tomorrow.
          </p>
          <div style={{ margin: '18px 0' }}>
            <Button
              variant="primary"
              className="btn-lg"
              onClick={() => setCurrentPage && setCurrentPage('register')}
            >
              Open Registration Window <ArrowRight size={16} />
            </Button>
          </div>
          <p className="reg-cta-closing">
            Explore our delegate pass tiers, referral verification, and conclave portal archive.
          </p>
        </div>
      </div>
    </section>
  );
}
