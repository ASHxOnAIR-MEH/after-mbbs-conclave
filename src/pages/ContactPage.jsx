import React, { useEffect, useRef, useState } from 'react';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../utils/usePageMeta';
import './ContactPage.css';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    ref.current.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return ref;
}

export default function ContactPage() {
  const ref = useReveal();

  usePageMeta({
    title: 'Contact IMA Parippally | Indian Medical Association, Kerala',
    description:
      'Get in touch with IMA Parippally Branch. Official phone: +91 82819 80653. Reach out for membership queries and official communications.',
    canonicalPath: '/contact',
  });

  const [formStatus, setFormStatus] = useState('idle'); // idle | sent | error
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = e => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Form submission placeholder — connect to backend / email service when ready
    setFormStatus('sent');
  };

  return (
    <main id="main-content" ref={ref}>

      {/* Page Hero */}
      <section className="page-hero" aria-label="Contact page header">
        <div className="container">
          <span className="eyebrow eyebrow--light">Get in Touch</span>
          <h1>Contact IMA Parippally</h1>
          <p>
            Reach IMA Parippally for membership enquiries, programme information,
            professional support or any official matters.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section section--ivory" aria-labelledby="contact-heading">
        <div className="container">
          <h2 id="contact-heading" className="visually-hidden">Contact Information</h2>
          <div className="contact-layout">

            {/* Contact Info */}
            <div className="contact-info">
              <div className="contact-info__card reveal">
                <img
                  src="/images/ima-logo.png"
                  alt="IMA Parippally"
                  className="contact-info__logo"
                  width="64"
                  height="64"
                />
                <h2 className="contact-info__name">IMA Parippally</h2>
                <p className="contact-info__full-name">Indian Medical Association<br />Parippally Branch, Kerala</p>

                <div className="contact-info__divider" />

                {/* Phone */}
                <div className="contact-info__item">
                  <div className="contact-info__item-icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                  </div>
                  <div className="contact-info__item-body">
                    <span className="contact-info__item-label">Phone</span>
                    <a href={siteConfig.phoneLink} className="contact-info__item-value contact-info__phone">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                {/* Email placeholder */}
                {siteConfig.email && (
                  <div className="contact-info__item">
                    <div className="contact-info__item-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    </div>
                    <div className="contact-info__item-body">
                      <span className="contact-info__item-label">Email</span>
                      <a href={`mailto:${siteConfig.email}`} className="contact-info__item-value">
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                )}

                {/* Address placeholder */}
                {siteConfig.address && (
                  <div className="contact-info__item">
                    <div className="contact-info__item-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <div className="contact-info__item-body">
                      <span className="contact-info__item-label">Address</span>
                      <span className="contact-info__item-value">{siteConfig.address}</span>
                    </div>
                  </div>
                )}

                {/* Office Timings placeholder */}
                {siteConfig.officeTimings && (
                  <div className="contact-info__item">
                    <div className="contact-info__item-icon" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                    </div>
                    <div className="contact-info__item-body">
                      <span className="contact-info__item-label">Office Hours</span>
                      <span className="contact-info__item-value">{siteConfig.officeTimings}</span>
                    </div>
                  </div>
                )}

                <div className="contact-info__divider" />

                {/* Call CTA */}
                <a href={siteConfig.phoneLink} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.5a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 18z"/></svg>
                  Call IMA Parippally
                </a>

                {/* Social */}
                <div className="contact-info__social">
                  {siteConfig.social.instagram && (
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                      aria-label="IMA Parippally on Instagram"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                      Instagram
                    </a>
                  )}
                  {siteConfig.social.youtube && (
                    <a
                      href={siteConfig.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                      aria-label={siteConfig.social.youtubeLabel}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.97A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
                      {siteConfig.social.youtubeLabel}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrap reveal reveal-delay-1">
              <div className="contact-form-card">
                <h3 className="contact-form-card__title">Send a Message</h3>
                <p className="contact-form-card__sub">
                  Fill in the form below and IMA Parippally will get back to you.
                </p>

                {formStatus === 'sent' ? (
                  <div className="contact-form-success">
                    <div className="contact-form-success__icon" aria-hidden="true">✓</div>
                    <h4>Message Received</h4>
                    <p>Thank you for contacting IMA Parippally. We will get back to you shortly.</p>
                  </div>
                ) : (
                  <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Contact form"
                  >
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="contact-name" className="form-label">Full Name *</label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          className="form-input"
                          placeholder="Dr. Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          autoComplete="name"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="contact-phone" className="form-label">Phone Number</label>
                        <input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          className="form-input"
                          placeholder="+91 00000 00000"
                          value={formData.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email" className="form-label">Email Address</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        className="form-input"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        autoComplete="email"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-subject" className="form-label">Subject *</label>
                      <select
                        id="contact-subject"
                        name="subject"
                        className="form-input form-select"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option value="Membership Enquiry">Membership Enquiry</option>
                        <option value="Program Information">Program Information</option>
                        <option value="CME / Academic">CME / Academic</option>
                        <option value="Welfare Schemes">Welfare Schemes</option>
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-message" className="form-label">Message *</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        className="form-input form-textarea"
                        placeholder="Your message to IMA Parippally…"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                      Send Message
                    </button>
                    <p className="contact-form-disclaimer">
                      Your message will be delivered to IMA Parippally. Do not share sensitive personal medical information in this form.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>

          {/* Maps placeholder */}
          {siteConfig.googleMapsEmbed && (
            <div className="contact-map reveal" style={{ marginTop: 'var(--space-2xl)' }}>
              <h3 className="contact-map__title">Location</h3>
              <div className="contact-map__embed">
                <iframe
                  src={siteConfig.googleMapsEmbed}
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: 'var(--r-xl)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="IMA Parippally Location Map"
                />
              </div>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}
