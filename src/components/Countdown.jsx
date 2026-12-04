import React from 'react';
import './Countdown.css';

export default function Countdown() {
  return (
    <div className="countdown-wrap countdown-archive-wrap float-1">
      <div className="cd-archive-badge-row">
        <span className="cd-archive-dot" />
        <span className="cd-archive-text">CONCLAVE ARCHIVE · COMPLETED</span>
      </div>
      <div className="cd-archive-date">
        24–26 SEPTEMBER 2026 · KOCHI, KERALA
      </div>
    </div>
  );
}
