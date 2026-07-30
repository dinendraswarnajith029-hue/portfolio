import React from 'react';
import './Skills.css';

const skillGroups = [
  {
    category: 'Languages',
    icon: 'fas fa-code',
    color: '#00d4ff',
    skills: [
      { name: 'JavaScript', level: 85, icon: 'fab fa-js' },
      { name: 'PHP', level: 80, icon: 'fab fa-php' },
      { name: 'Dart', level: 82, icon: 'fas fa-mobile-alt' },
      { name: 'Java', level: 70, icon: 'fab fa-java' },
      { name: 'Python', level: 68, icon: 'fab fa-python' },
      { name: 'C#', level: 65, icon: 'fas fa-terminal' },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    icon: 'fas fa-layer-group',
    color: '#7b61ff',
    skills: [
      { name: 'React', level: 85, icon: 'fab fa-react' },
      { name: 'Flutter', level: 82, icon: 'fas fa-mobile-alt' },
      { name: 'Laravel', level: 78, icon: 'fab fa-laravel' },
      { name: 'Node.js', level: 75, icon: 'fab fa-node-js' },
      { name: 'Bootstrap', level: 88, icon: 'fab fa-bootstrap' },
      { name: 'Tailwind CSS', level: 72, icon: 'fas fa-paint-brush' },
    ],
  },
  {
    category: 'Tools & Technologies',
    icon: 'fas fa-tools',
    color: '#ff61b6',
    skills: [
      { name: 'Git & GitHub', level: 88, icon: 'fab fa-git-alt' },
      { name: 'REST APIs', level: 85, icon: 'fas fa-plug' },
      { name: 'MySQL', level: 80, icon: 'fas fa-database' },
      { name: 'SQLite', level: 78, icon: 'fas fa-database' },
      { name: 'Vite', level: 75, icon: 'fas fa-bolt' },
      { name: 'Postman', level: 82, icon: 'fas fa-paper-plane' },
    ],
  },
];

const softSkills = [
  { name: 'Teamwork', icon: 'fas fa-users' },
  { name: 'Critical Thinking', icon: 'fas fa-brain' },
  { name: 'Time Management', icon: 'fas fa-clock' },
  { name: 'Communication', icon: 'fas fa-comments' },
  { name: 'Problem Solving', icon: 'fas fa-lightbulb' },
  { name: 'Adaptability', icon: 'fas fa-sync' },
];

const Skills = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">My Expertise</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            A diverse skill set spanning frontend, backend, and mobile development.
          </p>
        </div>

        <div className="skills-groups">
          {skillGroups.map((group, i) => (
            <div key={i} className="skill-group glass-card">
              <div className="skill-group-header">
                <div className="skill-group-icon" style={{ '--icon-color': group.color }}>
                  <i className={group.icon}></i>
                </div>
                <h3 className="skill-group-title">{group.category}</h3>
              </div>
              <div className="skill-list">
                {group.skills.map((skill, j) => (
                  <div key={j} className="skill-item">
                    <div className="skill-info">
                      <div className="skill-icon-name">
                        <i className={skill.icon} style={{ color: group.color }}></i>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{
                          width: `${skill.level}%`,
                          background: `linear-gradient(90deg, ${group.color}, var(--accent-purple))`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="soft-skills-section">
          <h3 className="soft-title">Soft Skills</h3>
          <div className="soft-skills-grid">
            {softSkills.map((skill, i) => (
              <div key={i} className="soft-skill-item glass-card">
                <i className={skill.icon}></i>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
