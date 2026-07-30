import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const roles = [
  'Full-Stack Developer',
  'Mobile App Developer',
  'Software Engineer Intern',
  'React & Flutter Expert',
  'UI/UX Enthusiast',
];

const Hero = () => {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const canvasRef = useRef(null);

  // Typing animation
  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIdx]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animFrame;
    const particles = [];
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '#00d4ff' : '#7b61ff',
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      ctx.globalAlpha = 1;
      animFrame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="hero-canvas"></canvas>
      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="container hero-content">
        <div className="hero-text">
          <div className="hero-greeting">
            <span className="wave">👋</span>
            <span> Hello, World! I'm</span>
          </div>
          <h1 className="hero-name">
            <span>Noragallage</span>
            <span className="name-highlight"> Dinendra</span>
            <br />
            <span className="name-last">Swarnajith</span>
          </h1>
          <div className="hero-role">
            <span className="role-prefix">I'm a </span>
            <span className="role-typed">{displayed}<span className="cursor">|</span></span>
          </div>
          <p className="hero-description">
            Results-driven Software Engineer intern at <strong>Amazoft (Pvt) Ltd</strong>, passionate about building
            modern web & mobile experiences with <span className="highlight">React</span>, <span className="highlight">Flutter</span>,
            and <span className="highlight">Node.js</span>. Based in 🇱🇰 Sri Lanka.
          </p>

          <div className="hero-badges">
            <span className="badge"><i className="fas fa-map-marker-alt"></i> Sri Lanka</span>
            <span className="badge"><i className="fas fa-briefcase"></i> Open to Opportunities</span>
            <span className="badge"><i className="fas fa-graduation-cap"></i> BSc Computing @ Kingston UK</span>
          </div>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary" id="hero-projects-btn">
              <i className="fas fa-rocket"></i> View My Work
            </a>
            <a href="#contact" className="btn btn-outline" id="hero-contact-btn">
              <i className="fas fa-envelope"></i> Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/dinendraswarnajith029-hue" target="_blank" rel="noreferrer" id="hero-github" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/dinendra-swarnajith-867342386" target="_blank" rel="noreferrer" id="hero-linkedin" aria-label="LinkedIn">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="mailto:dinendraswarnajith029@gmail.com" id="hero-email" aria-label="Email">
              <i className="fas fa-envelope"></i>
            </a>
            <a href="tel:+94701284460" id="hero-phone" aria-label="Phone">
              <i className="fas fa-phone"></i>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-avatar-ring">
            <div className="ring ring-1"></div>
            <div className="ring ring-2"></div>
            <div className="ring ring-3"></div>
            <div className="avatar-container">
              <div className="avatar-inner">
                <img
                  src="/profile.jpg"
                  alt="Noragallage Dinendra Swarnajith"
                  className="avatar-photo"
                />
                <div className="avatar-glow"></div>
              </div>
            </div>
            <div className="tech-orb orb-1"><i className="fab fa-react"></i></div>
            <div className="tech-orb orb-2"><i className="fas fa-mobile-alt"></i></div>
            <div className="tech-orb orb-3"><i className="fab fa-php"></i></div>
            <div className="tech-orb orb-4"><i className="fab fa-node-js"></i></div>
          </div>
          <div className="hero-stats">
            <div className="stat-item glass-card">
              <span className="stat-num">4+</span>
              <span className="stat-label">Years Coding</span>
            </div>
            <div className="stat-item glass-card">
              <span className="stat-num">10+</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item glass-card">
              <span className="stat-num">6+</span>
              <span className="stat-label">Technologies</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-dot"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
