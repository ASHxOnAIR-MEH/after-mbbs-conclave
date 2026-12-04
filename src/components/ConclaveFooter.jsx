import React from 'react';
import { Link } from 'react-router-dom';
import './ConclaveFooter.css';
import { Contact, Mail, Phone, MapPin, Calendar, Globe, ArrowLeft, ArrowRight } from 'lucide-react';

const navLinks = [
  { label: 'About the Conclave', href: '#hero'     },
  { label: 'Career Pillars',     href: '#pillars'  },
  { label: 'Our Speakers',       href: '#speakers' },
  { label: 'Event Agenda',       href: '#agenda'   },
  { label: 'Passes & Tiers',     href: '#pricing'  },
  { label: 'Meet the Team',      href: '#team'     },
  { label: 'HOSPEX Expo',        href: '#hospex'   },
  { label: 'FAQs',               href: '#faq'      },
];

export default function ConclaveFooter({ setCurrentPage }) {
  return (
    <footer className="conclave-footer">
      <div className="conclave-footer-container">
        <div className="conclave-footer-inner">

          {/* Brand */}
          <div className="conclave-footer-brand">
            <div className="conclave-footer-org">Indian Medical Association</div>
            <div className="conclave-footer-org-sub">Parippally Branch · Kerala State</div>
            <h4 className="conclave-footer-edition">Career After MBBS Conclave</h4>
            <p className="conclave-footer-tagline">
              Empowering Doctors. Transforming Careers. Exploring Hidden Treasures.
            </p>
            {/* HOSPEX badge in footer */}
            <div className="conclave-footer-hospex">
              <span className="conclave-footer-hospex-label">In Partnership with</span>
              <img src="/images/hospex-logo.png" alt="HOSPEX Healthcare Expo" className="conclave-footer-hospex-logo" />
            </div>

            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
              <button
                type="button"
                onClick={() => setCurrentPage && setCurrentPage('register')}
                className="conclave-footer-reg-btn"
              >
                Open Registration Window <ArrowRight size={13} />
              </button>
              <Link to="/programs?tab=past" className="conclave-footer-parent-link">
                <ArrowLeft size={14} /> Return to Past Programs Archive
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="conclave-footer-col-title">Conclave Sections</div>
            <ul className="conclave-footer-links">
              {navLinks.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="conclave-footer-link"
                    onClick={() => setCurrentPage && setCurrentPage('home')}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Details */}
          <div>
            <div className="conclave-footer-col-title">
              <Calendar size={14} color="#10b981" strokeWidth={2.5} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Event Details
            </div>
            <div className="conclave-footer-event-details">
              <div className="conclave-footer-event-row">
                <Calendar size={13} strokeWidth={2} />
                <span>24–26 September 2026</span>
              </div>
              <div className="conclave-footer-event-row conclave-footer-hybrid-pill">
                <Globe size={12} strokeWidth={2} />
                <span>Hybrid Event · Offline + Live Online via Zoom</span>
              </div>
              <div className="conclave-footer-event-row">
                <MapPin size={13} strokeWidth={2} />
                <span>
                  Chakolas Pavilion Events Center<br />
                  NH966A, North Kalamassery,<br />
                  Kochi, Kerala 683104
                </span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <div className="conclave-footer-col-title">
              <Contact size={14} color="#10b981" strokeWidth={2.5} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Contact &amp; Enquiries
            </div>
            <div className="conclave-footer-contacts">
              <a href="mailto:imaparippally@gmail.com" className="conclave-footer-contact">
                <Mail size={14} strokeWidth={2} />
                imaparippally@gmail.com
              </a>
              <a href="tel:+918281980653" className="conclave-footer-contact">
                <Phone size={14} strokeWidth={2} />
                +91 82819 80653
              </a>
            </div>
            <p className="conclave-footer-support-note">
              For certificate inquiries, attendee questions, or future event batches, reach out to our organizing team.
            </p>
          </div>

        </div>

        <div className="conclave-footer-bottom">
          <div className="conclave-footer-bottom-inner">
            <p className="conclave-footer-copy">
              &copy; 2026 IMA Parippally Branch, Kerala. All rights reserved. Organised in partnership with HOSPEX Healthcare Expo.
            </p>
            <div className="conclave-footer-legal">
              <button type="button" onClick={() => setCurrentPage && setCurrentPage('privacy-policy')} className="conclave-footer-legal-link">Privacy Policy</button>
              <button type="button" onClick={() => setCurrentPage && setCurrentPage('terms')} className="conclave-footer-legal-link">Terms &amp; Conditions</button>
              <button type="button" onClick={() => setCurrentPage && setCurrentPage('refund-policy')} className="conclave-footer-legal-link">Refund Policy</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
