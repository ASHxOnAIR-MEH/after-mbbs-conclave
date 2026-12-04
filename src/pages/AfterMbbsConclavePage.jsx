import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ConclaveNavbar from '../components/ConclaveNavbar';
import ConclaveFooter from '../components/ConclaveFooter';
import Hero from '../components/Hero';
import WhyAttend from '../components/WhyAttend';
import Community from '../components/Community';
import Hospex from '../components/Hospex';
import Sponsors from '../components/Sponsors';
import Pillars from '../components/Pillars';
import Speakers from '../components/Speakers';
import Agenda from '../components/Agenda';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import MeetTheTeam from '../components/MeetTheTeam';
import StudentTeam from '../components/StudentTeam';
import RegistrationCTA from '../components/RegistrationCTA';
import Testimonials from '../components/Testimonials';
import RegistrationPage from '../components/RegistrationPage';
import FloatingBackground from '../components/FloatingBackground';
import LegalPage from '../components/LegalPage';
import usePageMeta from '../utils/usePageMeta';
import { Archive, ArrowLeft, ArrowUpRight, ClipboardList } from 'lucide-react';
import './AfterMbbsConclavePage.css';

function resolvePageFromHash(hash) {
  if (hash === '#register' || hash === '#/register') return 'register';
  if (hash === '#privacy-policy' || hash === '#privacy') return 'privacy-policy';
  if (hash === '#terms') return 'terms';
  if (hash === '#refund-policy' || hash === '#refund') return 'refund-policy';
  if (hash === '#disclaimer') return 'disclaimer';
  return 'home';
}

export default function AfterMbbsConclavePage() {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(() =>
    resolvePageFromHash(location.hash)
  );

  usePageMeta({
    title: 'Career After MBBS – Exploring Hidden Treasures | IMA Parippally Conclave',
    description:
      'Official Conclave archive and registration portal for Career After MBBS: Exploring Hidden Treasures by IMA Parippally Branch in association with HOSPEX Healthcare Expo, Kochi.',
    canonicalPath: '/programs/career-after-mbbs',
  });

  // Sync React Router location.hash & browser hashchange with current page view
  useEffect(() => {
    setCurrentPage(resolvePageFromHash(location.hash));
  }, [location.hash]);

  useEffect(() => {
    const handleHash = () => {
      setCurrentPage(resolvePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Handle page transitions
  const handleSetPage = (page) => {
    setCurrentPage(page);
    if (page === 'register') {
      window.location.hash = '#register';
    } else if (page === 'home') {
      if (window.location.hash) {
        history.pushState(null, '', window.location.pathname);
      }
    } else {
      window.location.hash = `#${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="conclave-wrapper">
      {/* ── Top Portal Breadcrumb & Archive Bar (scrolls away cleanly above sticky navbar) ── */}
      <aside className="conclave-top-bar" aria-label="IMA Parippally Portal Link">
        <div className="conclave-top-bar__inner">
          <Link to="/programs?tab=past" className="conclave-top-bar__back">
            <ArrowLeft size={13} strokeWidth={2.5} />
            <span>Back to Past Programs</span>
          </Link>

          <div className="conclave-top-bar__notice">
            <span className="conclave-top-bar__badge">
              <Archive size={11} strokeWidth={2.5} />
              Past Program Archive
            </span>
            <span className="conclave-top-bar__text">
              24–26 Sept 2026 · Chakolas Pavilion Events Center, Kochi
            </span>
          </div>

          <div className="conclave-top-bar__right">
            <button
              type="button"
              onClick={() => handleSetPage('register')}
              className="conclave-top-bar__reg-btn"
            >
              <ClipboardList size={12} strokeWidth={2.5} />
              <span>Registration Window</span>
            </button>
            <Link to="/" className="conclave-top-bar__home">
              <span>IMA Parippally Main Site</span>
              <ArrowUpRight size={13} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </aside>

      <FloatingBackground />
      <ConclaveNavbar setCurrentPage={handleSetPage} />

      {currentPage === 'home' ? (
        <main id="main-content" className="conclave-main-flow">
          {/* ── Main Conclave Sections ── */}
          <Hero setCurrentPage={handleSetPage} />
          <WhyAttend />
          <Community />
          <Hospex />
          <Sponsors />
          <Pillars />
          <Speakers />
          <Agenda />
          <Pricing setCurrentPage={handleSetPage} />
          <FAQ />
          {/* ── Teams & Leaders ── */}
          <MeetTheTeam />
          <StudentTeam />
          <RegistrationCTA setCurrentPage={handleSetPage} />
          <Testimonials />
        </main>
      ) : currentPage === 'register' ? (
        <main id="main-content" className="conclave-register-flow">
          <RegistrationPage setCurrentPage={handleSetPage} />
        </main>
      ) : (
        <main id="main-content" className="conclave-legal-flow">
          <LegalPage page={currentPage} setCurrentPage={handleSetPage} />
        </main>
      )}

      <ConclaveFooter setCurrentPage={handleSetPage} />
    </div>
  );
}
