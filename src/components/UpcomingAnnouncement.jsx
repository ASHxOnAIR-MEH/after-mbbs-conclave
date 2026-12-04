import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, X, ExternalLink, Calendar } from 'lucide-react';
import programs from '../data/programs';
import './UpcomingAnnouncement.css';

const DISMISS_KEY = 'ima_upcoming_announcement_dismissed_v1';

export default function UpcomingAnnouncement() {
  const location = useLocation();
  const upcomingProgram = programs.find(p => p.lifecycle === 'upcoming');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!upcomingProgram) return;
    // Do not show popup if already viewing the announced programme page or dismissed this session
    if (location.pathname === `/programs/${upcomingProgram.slug}`) {
      setVisible(false);
      return;
    }
    try {
      if (sessionStorage.getItem(DISMISS_KEY) === '1') return;
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => setVisible(true), 450);
    return () => window.clearTimeout(timer);
  }, [upcomingProgram, location.pathname]);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  if (!visible || !upcomingProgram) return null;

  return (
    <aside
      className="upcoming-toast"
      role="status"
      aria-live="polite"
      aria-label="New upcoming programme announced"
    >
      <div className="upcoming-toast__header">
        <span className="upcoming-toast__badge">
          <Bell size={13} strokeWidth={2.4} aria-hidden="true" />
          New Upcoming Programme Announced
        </span>
        <button
          type="button"
          className="upcoming-toast__close"
          onClick={handleDismiss}
          aria-label="Dismiss programme announcement"
        >
          <X size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      <h3 className="upcoming-toast__title">{upcomingProgram.title}</h3>
      <p className="upcoming-toast__subtitle">{upcomingProgram.subtitle}</p>
      <p className="upcoming-toast__meta">
        <Calendar size={13} strokeWidth={2.2} aria-hidden="true" />
        <span>{upcomingProgram.date} · {upcomingProgram.venue}</span>
      </p>

      <div className="upcoming-toast__actions">
        <Link
          to={`/programs/${upcomingProgram.slug}`}
          className="upcoming-toast__btn-primary"
          onClick={handleDismiss}
        >
          View Programme
        </Link>
        {upcomingProgram.externalUrl && (
          <a
            href={upcomingProgram.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="upcoming-toast__btn-secondary"
          >
            {upcomingProgram.externalCtaLabel || 'Book Now'}
            <ExternalLink size={13} strokeWidth={2.3} aria-hidden="true" />
          </a>
        )}
      </div>
    </aside>
  );
}
