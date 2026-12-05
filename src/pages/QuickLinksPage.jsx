import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';
import usePageMeta from '../utils/usePageMeta';
import './QuickLinksPage.css';

const quickLinkGroups = [
  {
    group: 'IMA Kerala State Portals',
    items: [
      {
        title: 'IMA Kerala State Branch',
        desc: 'Official state headquarters website for news, circulars, state leadership, and announcements.',
        url: 'https://www.imakerala.com/',
        external: true,
      },
      {
        title: 'IMA Connect Member Portal',
        desc: 'Log in with OTP, manage your IMA profile, and access state member services.',
        url: 'https://imakerala.biz',
        external: true,
      },
      {
        title: 'Enroll for IMA Membership',
        desc: 'Official online registration portal for new IMA Connect membership enrolment.',
        url: 'https://imakerala.biz/registration',
        external: true,
      },
      {
        title: 'IMA Kerala Official Schemes',
        desc: 'Complete state-level directory of Social Security, PPS, HPS, KHS, PDSS, Pension, and PEPS schemes.',
        url: 'https://www.imakerala.com/scheme',
        external: true,
      },
      {
        title: 'IMA Green Book 2025 – 2026',
        desc: 'Official IMA Kerala State Branch directory and reference handbook.',
        url: 'https://drive.google.com/file/d/1uYVWJQUSHu6pjJxsRHzQ6vsSMq6XGTt7/view?usp=sharing',
        external: true,
      },
      {
        title: 'IMA National Headquarters',
        desc: 'Official website of the Indian Medical Association National HQ, New Delhi.',
        url: 'https://www.ima-india.org/ima/',
        external: true,
      },
    ],
  },
  {
    group: 'State Services, Publications & Support',
    items: [
      {
        title: 'Disease Outbreak Reporting System',
        desc: 'IMA Kerala official public health disease outbreak reporting portal.',
        url: 'https://www.imakerala.com/OutBreak/',
        external: true,
      },
      {
        title: 'IMA Live',
        desc: 'Official IMA digital broadcast and CME streaming portal.',
        url: 'https://www.imalive.in/',
        external: true,
      },
      {
        title: 'Local Branches Directory',
        desc: 'Explore North, Mid, and South Zone IMA local branches across Kerala.',
        url: 'https://www.imakerala.com/localbranch',
        external: true,
      },
      {
        title: 'IMA Kerala Newsletters & Updates',
        desc: 'State newsletters, AMS updates, and official working committee circulars.',
        url: 'https://www.imakerala.com/news-letter',
        external: true,
      },
      {
        title: 'IMA Helping Hands Support',
        desc: 'Confidential emotional support initiative operated by IMA Kerala.',
        url: 'https://www.imakerala.com/ima-support',
        external: true,
      },
      {
        title: 'National PP Scheme Portal (NPPS)',
        desc: 'Dedicated National Professional Protection Scheme portal.',
        url: 'https://www.nimapps.com/',
        external: true,
      },
    ],
  },
  {
    group: 'IMA Parippally Quick Access',
    items: [
      {
        title: 'Programmes of IMA Parippally',
        desc: 'Browse Ongoing, Upcoming (LinkedIn for Doctors), and Past (Career After MBBS) programmes.',
        to: '/programs',
      },
      {
        title: 'Leadership & Office Bearers',
        desc: 'Official branch office bearers and executive committee portal.',
        to: '/leadership',
      },
      {
        title: 'Resources & Downloads',
        desc: 'Branch circulars, forms, and official notices.',
        to: '/resources',
      },
      {
        title: 'Job Portal (IMA Kerala Employment Bureau)',
        desc: 'Access official IMA Kerala hospital vacancy notices and doctor career programmes.',
        to: '/job-portal',
      },
    ],
  },
];

export default function QuickLinksPage() {
  usePageMeta({
    title: 'Quick Links | IMA Parippally & IMA Kerala Official Portals',
    description:
      'Direct access to official IMA Kerala State portals, IMA Connect, Green Book, Schemes, Job Portal, and IMA Parippally resources.',
    canonicalPath: '/quick-links',
  });

  return (
    <main id="main-content">
      <section className="page-hero" aria-label="Quick Links page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Official Directory</span>
          <h1>Quick Links</h1>
          <p>
            Verified official links from IMA Kerala State Branch (imakerala.com) and IMA Parippally.
          </p>
        </div>
      </section>

      <section className="section section--ivory" aria-label="Quick links directory">
        <div className="container">
          <div className="quicklinks-groups">
            {quickLinkGroups.map(section => (
              <div key={section.group} className="quicklinks-group">
                <h2 className="quicklinks-group__title">{section.group}</h2>
                <div className="quicklinks-grid">
                  {section.items.map(item =>
                    item.external ? (
                      <a
                        key={item.title}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="quicklink-card"
                      >
                        <div className="quicklink-card__head">
                          <h3>{item.title}</h3>
                          <ExternalLink size={16} className="quicklink-card__icon" aria-hidden="true" />
                        </div>
                        <p>{item.desc}</p>
                        <span className="quicklink-card__cta">Open Official Link ↗</span>
                      </a>
                    ) : (
                      <Link key={item.title} to={item.to} className="quicklink-card">
                        <div className="quicklink-card__head">
                          <h3>{item.title}</h3>
                          <ArrowRight size={16} className="quicklink-card__icon" aria-hidden="true" />
                        </div>
                        <p>{item.desc}</p>
                        <span className="quicklink-card__cta">Open Page →</span>
                      </Link>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
