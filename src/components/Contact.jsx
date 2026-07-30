import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build mailto link
    const mailto = `mailto:dinendraswarnajith029@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.open(mailto, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-bg-glow"></div>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you!
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-info-card glass-card">
              <h3>Let's Talk!</h3>
              <p>
                I'm currently open to new opportunities and exciting projects.
                Whether it's a full-time role, freelance work, or just a chat — feel free to reach out.
              </p>

              <div className="contact-links">
                <a href="mailto:dinendraswarnajith029@gmail.com" className="contact-link" id="contact-email-link">
                  <div className="cl-icon email-icon"><i className="fas fa-envelope"></i></div>
                  <div className="cl-text">
                    <span className="cl-label">Email</span>
                    <span className="cl-value">dinendraswarnajith029@gmail.com</span>
                  </div>
                </a>
                <a href="tel:+94701284460" className="contact-link" id="contact-phone-link">
                  <div className="cl-icon phone-icon"><i className="fas fa-phone"></i></div>
                  <div className="cl-text">
                    <span className="cl-label">Phone</span>
                    <span className="cl-value">+94 70 128 4460</span>
                  </div>
                </a>
                <a href="https://github.com/dinendraswarnajith029-hue" target="_blank" rel="noreferrer" className="contact-link" id="contact-github-link">
                  <div className="cl-icon github-icon"><i className="fab fa-github"></i></div>
                  <div className="cl-text">
                    <span className="cl-label">GitHub</span>
                    <span className="cl-value">dinendraswarnajith029-hue</span>
                  </div>
                </a>
                <a href="https://www.linkedin.com/in/dinendra-swarnajith-867342386" target="_blank" rel="noreferrer" className="contact-link" id="contact-linkedin-link">
                  <div className="cl-icon linkedin-icon"><i className="fab fa-linkedin"></i></div>
                  <div className="cl-text">
                    <span className="cl-label">LinkedIn</span>
                    <span className="cl-value">dinendra-swarnajith</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form className="contact-form glass-card" onSubmit={handleSubmit} id="contact-form">
              <h3>Send a Message</h3>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project Inquiry"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn" id="form-submit-btn">
                {submitted ? (
                  <><i className="fas fa-check"></i> Message Sent!</>
                ) : (
                  <><i className="fas fa-paper-plane"></i> Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
