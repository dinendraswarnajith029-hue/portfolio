import React from 'react';
import './Education.css';

const education = [
  {
    degree: 'BSc (Hons) Computing Science in Software Engineering (TOP UP)',
    institution: 'Kingston University (UK)',
    period: '2025 – 2026',
    icon: '🎓',
    color: '#00d4ff',
    description: 'Advanced degree focusing on software engineering principles, system design, and modern development methodologies.',
    achievement: 'Top Up Program',
  },
  {
    degree: 'Higher National Diploma (HND) in Software Engineering',
    institution: 'Esoft Metro Campus Rathnapura – Pearson',
    period: '2023 – 2025',
    icon: '📜',
    color: '#7b61ff',
    description: 'Comprehensive program covering software development, database design, and web technologies through practical industry-aligned curriculum.',
    achievement: 'Completed',
  },
  {
    degree: 'Diploma in ICT (Information and Communication Technology)',
    institution: 'Esoft Metro Campus Rathnapura',
    period: '2022 – 2023',
    icon: '💻',
    color: '#ff61b6',
    description: 'Foundation in IT concepts, programming basics, and computer systems fundamentals.',
    achievement: '🏆 Batch Top',
  },
];

const certifications = [
  { name: 'Learning SQL', platform: 'LinkedIn Learning', icon: 'fas fa-database', color: '#00d4ff' },
  { name: 'Learning Python', platform: 'LinkedIn Learning', icon: 'fab fa-python', color: '#7b61ff' },
  { name: 'Blockchain Certification Training', platform: 'LinkedIn Learning', icon: 'fas fa-link', color: '#ff61b6' },
  { name: 'Front End Development', platform: 'LinkedIn Learning', icon: 'fas fa-code', color: '#00d4ff' },
];

const Education = () => {
  return (
    <section id="education" className="section edu-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Academic Journey</span>
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-subtitle">
            Building a strong foundation through continuous learning and academic excellence.
          </p>
        </div>

        <div className="edu-layout">
          <div className="edu-column">
            <h3 className="column-title"><i className="fas fa-graduation-cap"></i> Education</h3>
            <div className="edu-cards">
              {education.map((edu, i) => (
                <div key={i} className="edu-card glass-card">
                  <div className="edu-icon">{edu.icon}</div>
                  <div className="edu-content">
                    <div className="edu-top">
                      <div>
                        <h4 className="edu-degree">{edu.degree}</h4>
                        <p className="edu-institution">
                          <i className="fas fa-university"></i> {edu.institution}
                        </p>
                      </div>
                      <div className="edu-right">
                        <span className="edu-period">{edu.period}</span>
                        <span className="edu-achievement" style={{ '--ach-color': edu.color }}>
                          {edu.achievement}
                        </span>
                      </div>
                    </div>
                    <p className="edu-desc">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cert-column">
            <h3 className="column-title"><i className="fas fa-certificate"></i> Certifications</h3>
            <div className="cert-cards">
              {certifications.map((cert, i) => (
                <div key={i} className="cert-card glass-card">
                  <div className="cert-icon" style={{ '--cert-color': cert.color }}>
                    <i className={cert.icon}></i>
                  </div>
                  <div className="cert-info">
                    <h4 className="cert-name">{cert.name}</h4>
                    <p className="cert-platform">
                      <i className="fab fa-linkedin"></i> {cert.platform}
                    </p>
                  </div>
                  <div className="cert-check">
                    <i className="fas fa-check-circle"></i>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
