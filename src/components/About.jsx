import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Who I Am</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Passionate about crafting elegant digital solutions and exceptional user experiences.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card glass-card">
            <div className="about-icon-wrap">
              <i className="fas fa-user-astronaut"></i>
            </div>
            <div className="about-text">
              <h3>My Story</h3>
              <p>
                I'm a results-driven and adaptable Software Engineer, currently working as a
                <strong> Software Engineering Intern at Amazoft (Pvt) Ltd</strong>. I'm proficient in
                full-stack web and mobile development, leveraging modern tech stacks including
                React, Node.js, Dart/Flutter, PHP (Laravel), and MySQL/SQLite.
              </p>
              <p>
                Passionate about designing responsive UIs, integrating RESTful APIs, and writing
                clean, scalable code to deliver high-performance software solutions. Currently
                pursuing a <strong>BSc (Hons) in Computing Science</strong> at Kingston University, UK.
              </p>
            </div>
          </div>

          <div className="about-highlights">
            <div className="highlight-item glass-card">
              <div className="hi-icon"><i className="fas fa-code"></i></div>
              <div className="hi-content">
                <h4>Full-Stack Development</h4>
                <p>Building end-to-end solutions with React, Node.js, PHP (Laravel), and MySQL</p>
              </div>
            </div>
            <div className="highlight-item glass-card">
              <div className="hi-icon"><i className="fas fa-mobile-alt"></i></div>
              <div className="hi-content">
                <h4>Mobile Development</h4>
                <p>Cross-platform mobile apps with Flutter & Dart for iOS and Android</p>
              </div>
            </div>
            <div className="highlight-item glass-card">
              <div className="hi-icon"><i className="fas fa-paint-brush"></i></div>
              <div className="hi-content">
                <h4>UI/UX Design</h4>
                <p>Crafting clean, responsive and modern interfaces with attention to detail</p>
              </div>
            </div>
            <div className="highlight-item glass-card">
              <div className="hi-icon"><i className="fas fa-server"></i></div>
              <div className="hi-content">
                <h4>Backend & APIs</h4>
                <p>Scalable backend services, RESTful APIs, and efficient database architecture</p>
              </div>
            </div>
          </div>
        </div>

        <div className="about-info-row">
          <div className="info-pill">
            <i className="fas fa-map-marker-alt"></i>
            <span>Sri Lanka</span>
          </div>
          <div className="info-pill">
            <i className="fas fa-envelope"></i>
            <a href="mailto:dinendraswarnajith029@gmail.com">dinendraswarnajith029@gmail.com</a>
          </div>
          <div className="info-pill">
            <i className="fas fa-phone"></i>
            <a href="tel:+94701284460">+94 70 128 4460</a>
          </div>
          <div className="info-pill">
            <i className="fab fa-linkedin"></i>
            <a href="https://www.linkedin.com/in/dinendra-swarnajith-867342386" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
