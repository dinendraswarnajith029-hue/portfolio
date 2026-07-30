import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Smart Bus Tracking System',
    category: 'Web App',
    description: 'A web-based system for real-time bus tracking, route management, and passenger updates. Integrated live GPS location data with dynamic map interfaces and secure admin dashboards.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Live GPS API'],
    icon: '🚌',
    color: '#00d4ff',
    github: 'https://github.com/dinendraswarnajith029-hue/Smart-Bus-Tracking-System',
    featured: true,
    tags: ['GPS', 'Real-time', 'Dashboard'],
  },
  {
    id: 2,
    title: 'HealthMate – Personal Health Tracker',
    category: 'Mobile App',
    description: 'A Flutter-based personal health tracking application with offline data persistence using SQLite. Integrated REST APIs to fetch health metrics and sync user data seamlessly.',
    tech: ['Flutter', 'Dart', 'SQLite', 'REST APIs'],
    icon: '💊',
    color: '#7b61ff',
    github: 'https://github.com/dinendraswarnajith029-hue/Health-Mate-mini-mobile-App',
    featured: true,
    tags: ['Health', 'Offline-first', 'Mobile'],
  },
  {
    id: 3,
    title: 'FitTrackPro – Fitness Tracker',
    category: 'Mobile App',
    description: 'A cross-platform mobile app for workout tracking and activity logging with offline support, Provider state management, and barcode food data API integration.',
    tech: ['Flutter', 'Dart', 'SQLite', 'Provider', 'Barcode API'],
    icon: '💪',
    color: '#ff61b6',
    github: 'https://github.com/dinendraswarnajith029-hue/FitTrackPro-App',
    featured: false,
    tags: ['Fitness', 'Mobile', 'State Management'],
  },
  {
    id: 4,
    title: 'Fashion E-Commerce Store',
    category: 'Web App',
    description: 'A full-stack e-commerce web platform with cart management, secure login, and role-based admin controls. Designed responsive UI components for an engaging shopping experience.',
    tech: ['PHP', 'Laravel', 'MySQL', 'JavaScript', 'Bootstrap'],
    icon: '👗',
    color: '#00d4ff',
    github: 'https://github.com/dinendraswarnajith029-hue/Fashion-Ecommerce-Store',
    featured: true,
    tags: ['E-Commerce', 'Full-Stack', 'Laravel'],
  },
  {
    id: 5,
    title: 'SkyCast Weather App',
    category: 'Mobile App',
    description: 'A modern Flutter weather application with REST API integration to display real-time weather information with a clean and responsive UI across all devices.',
    tech: ['Flutter', 'Dart', 'REST API', 'Weather API'],
    icon: '⛅',
    color: '#7b61ff',
    github: 'https://github.com/dinendraswarnajith029-hue/SkyCast-Weather-App',
    featured: false,
    tags: ['Weather', 'Mobile', 'Real-time'],
  },
  {
    id: 6,
    title: 'Student Management System',
    category: 'Desktop App',
    description: 'A desktop-based student management application built with C# Windows Forms for handling student data and administration tasks efficiently.',
    tech: ['C#', 'Windows Forms', '.NET', 'SQL Server'],
    icon: '🎓',
    color: '#ff61b6',
    github: 'https://github.com/dinendraswarnajith029-hue/Student-Management-System',
    featured: false,
    tags: ['Desktop', 'C#', 'Administration'],
  },
];

const filters = ['All', 'Web App', 'Mobile App', 'Desktop App'];

const Projects = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">My Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A showcase of my best work across web, mobile, and desktop platforms.
          </p>
        </div>

        <div className="project-filters">
          {filters.map(f => (
            <button
              key={f}
              id={`filter-${f.replace(/\s/g, '-').toLowerCase()}`}
              className={`filter-btn ${active === f ? 'active' : ''}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.map(project => (
            <div key={project.id} className={`project-card glass-card ${project.featured ? 'featured' : ''}`}>
              {project.featured && <div className="featured-badge">⭐ Featured</div>}
              <div className="project-icon-header" style={{ '--project-color': project.color }}>
                <span className="project-emoji">{project.icon}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((t, i) => (
                  <span key={i} className="project-tag">{t}</span>
                ))}
              </div>
              <div className="project-tech">
                {project.tech.map((t, i) => (
                  <span key={i} className="badge">{t}</span>
                ))}
              </div>
              <div className="project-actions">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline project-btn"
                  id={`project-github-${project.id}`}
                >
                  <i className="fab fa-github"></i> View Code
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-footer">
          <a
            href="https://github.com/dinendraswarnajith029-hue"
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
            id="view-all-github"
          >
            <i className="fab fa-github"></i> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
