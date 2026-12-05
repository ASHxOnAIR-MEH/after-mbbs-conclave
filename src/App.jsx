import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import UpcomingAnnouncement from './components/UpcomingAnnouncement';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import LeadershipPage from './pages/LeadershipPage';
import ProgramsPage from './pages/ProgramsPage';
import ProgramDetailPage from './pages/ProgramDetailPage';
import AfterMbbsConclavePage from './pages/AfterMbbsConclavePage';
import LinkedInForDoctorsPage from './pages/LinkedInForDoctorsPage';
import MembershipPage from './pages/MembershipPage';
import SchemesPage from './pages/SchemesPage';
import GalleryPage from './pages/GalleryPage';
import QuickLinksPage from './pages/QuickLinksPage';
import JobPortalPage from './pages/JobPortalPage';
import NewsPage from './pages/NewsPage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';
import './index.css';

function AppContent() {
  const location = useLocation();
  const isConclaveRoute =
    location.pathname === '/programs/career-after-mbbs' ||
    location.pathname === '/after-mbbs';

  return (
    <div className={`page-wrapper ${isConclaveRoute ? 'page-wrapper--conclave' : ''}`}>
      {!isConclaveRoute && <Navbar />}
      <div className={isConclaveRoute ? 'page-content-conclave' : 'page-content'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/linkedin-for-doctors" element={<LinkedInForDoctorsPage />} />
          <Route path="/programs/career-after-mbbs" element={<AfterMbbsConclavePage />} />
          <Route path="/after-mbbs" element={<AfterMbbsConclavePage />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/quick-links" element={<QuickLinksPage />} />
          <Route path="/job-portal" element={<JobPortalPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* 404 — redirect to home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      {!isConclaveRoute && <Footer />}
      {!isConclaveRoute && <UpcomingAnnouncement />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
