import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-content">
      <div className="footer-logo">
        <span className="logo-bracket">&lt;</span>
        <span className="logo-name">Dinendra</span>
        <span className="logo-bracket"> /&gt;</span>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} Noragallage Dinendra Swarnajith. Crafted with ❤️ & React.
      </p>
      <div className="footer-socials">
        <a href="https://github.com/dinendraswarnajith029-hue" target="_blank" rel="noreferrer" aria-label="GitHub">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://www.linkedin.com/in/dinendra-swarnajith-867342386" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="mailto:dinendraswarnajith029@gmail.com" aria-label="Email">
          <i className="fas fa-envelope"></i>
        </a>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
