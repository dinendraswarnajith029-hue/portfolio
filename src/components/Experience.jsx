import React from 'react';
import './Experience.css';

const experience = [
  {
    company: 'Amazoft (Pvt) Ltd',
    role: 'Software Engineer Intern',
    period: '2026 – Present',
    location: 'Sri Lanka',
    logo: 'A',
    color: '#00d4ff',
    points: [
      'Frontend & Mobile Development: Developed responsive web applications using React and cross-platform mobile apps using Flutter (Dart).',
      'Backend Development & APIs: Built scalable backend services, RESTful APIs, and database structures using Node.js and MySQL.',
      'State Management & UI/UX: Implemented clean architecture and efficient state management patterns for seamless user experience across devices.',
      'Agile Collaboration: Participated in sprint planning, code reviews, and version control using Git to ensure high-quality software delivery.',
    ],
    tech: ['React', 'Flutter', 'Node.js', 'MySQL', 'REST APIs', 'Git'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section experience-section">
      <div className="exp-bg-glow"></div>
      <div className="container">
        <div className="section-header">
          <span className="section-label">Work History</span>
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle">
            Real-world experience building production-grade software solutions.
          </p>
        </div>

        <div className="timeline">
          {experience.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-connector">
                <div className="timeline-dot" style={{ '--dot-color': exp.color }}></div>
                <div className="timeline-line"></div>
              </div>
              <div className="timeline-card glass-card">
                <div className="exp-header">
                  <div className="exp-logo" style={{ '--logo-color': exp.color }}>
                    {exp.logo}
                  </div>
                  <div className="exp-meta">
                    <h3 className="exp-role">{exp.role}</h3>
                    <div className="exp-company">
                      <span>{exp.company}</span>
                      <span className="exp-sep">·</span>
                      <span className="exp-location"><i className="fas fa-map-marker-alt"></i> {exp.location}</span>
                    </div>
                  </div>
                  <div className="exp-period">
                    <i className="fas fa-calendar-alt"></i>
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="exp-points">
                  {exp.points.map((p, j) => (
                    <li key={j} className="exp-point">
                      <span className="point-dot"></span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                <div className="exp-tech">
                  {exp.tech.map((t, j) => (
                    <span key={j} className="badge">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
