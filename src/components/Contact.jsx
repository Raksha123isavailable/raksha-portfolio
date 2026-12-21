import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { isPlaceholderValue, personalInfo as defaultPersonalInfo } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import './Contact.css';

export function Contact({
  personalInfo = defaultPersonalInfo,
  onExternalAction,
  onDownloadCV,
  onNotify,
}) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);
    const mailtoUrl = `mailto:${encodeURIComponent(
      personalInfo.email
    )}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
    onNotify('Message Ready', 'Opening your email app with the message pre-filled.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      onNotify('Email Copied', `${personalInfo.email} copied to clipboard.`);
    } catch {
      onNotify('Email Address', personalInfo.email);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="section-kicker">
            <Mail size={14} />
            <span>07 / Contact</span>
          </span>
          <h2 className="section-title">
            Let&apos;s Create Something <span className="gradient-text">Extraordinary.</span>
          </h2>
          <p className="section-subtitle">
            Open to software development internships, hackathons, and collaborative tech projects.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <h3>Contact Information</h3>
            <p className="contact-intro">
              Reach out directly by email or connect through GitHub and LinkedIn.
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <span className="contact-item-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-label">Location</span>
                  <strong className="contact-value">{personalInfo.location}</strong>
                </div>
              </div>

              <div className="contact-item">
                <span className="contact-item-icon">
                  <Mail size={18} />
                </span>
                <div className="contact-value-row">
                  <div>
                    <span className="contact-label">Email</span>
                    <strong className="contact-value">{personalInfo.email}</strong>
                  </div>
                  <button
                    type="button"
                    className="icon-copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                  >
                    <Copy size={15} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="contact-link-row"
                onClick={() => onExternalAction(personalInfo.github, 'GitHub Profile')}
              >
                <span className="contact-item-icon">
                  <Github size={18} />
                </span>
                <div>
                  <span className="contact-label">GitHub</span>
                  <strong className="contact-value">@{personalInfo.githubUsername}</strong>
                </div>
              </button>

              <button
                type="button"
                className="contact-link-row"
                onClick={() => onExternalAction(personalInfo.linkedin, 'LinkedIn Profile')}
              >
                <span className="contact-item-icon">
                  <Linkedin size={18} />
                </span>
                <div>
                  <span className="contact-label">LinkedIn</span>
                  <strong className="contact-value">{personalInfo.linkedinName}</strong>
                </div>
              </button>
            </div>

            <div className="cv-box">
              <div>
                <h4>Curriculum Vitae (CV)</h4>
                <p>
                  {!isPlaceholderValue(personalInfo.cvUrl)
                    ? 'Download my latest CV in PDF format.'
                    : 'Available on request or coming soon.'}
                </p>
              </div>
              <button type="button" className="btn btn-primary" onClick={onDownloadCV}>
                <FileDown size={17} />
                <span>Download CV</span>
              </button>
            </div>
          </motion.div>

          <motion.form
            className="contact-form-card card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <h3>Send a Message</h3>
            <p className="contact-intro">
              Write a quick note below to start a conversation.
            </p>

            <div className="form-row-two">
              <div className="form-field">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Internship inquiry / Project collaboration"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={3}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            {submitted && (
              <div className="form-success-banner" role="status">
                <CheckCircle2 size={18} />
                <span>Your message is ready to send via your default email client.</span>
              </div>
            )}

            <MagneticButton type="submit" className="btn btn-primary submit-btn">
              <Send size={17} />
              <span>Send Message</span>
            </MagneticButton>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
