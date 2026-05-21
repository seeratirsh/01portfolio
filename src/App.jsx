import { useEffect } from 'react';
import './index.css';
import MatrixRain from './components/MatrixRain';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function Divider() {
  return (
    <div className="section-divider">
      <div className="divider-line" />
    </div>
  );
}

export default function App() {
  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('section').forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <MatrixRain />
      <Navbar />
      <Hero />
      <Divider />
      <Skills />
      <Divider />
      <Projects />
      <Divider />
      <Experience />
      <Divider />
      <Contact />
      <footer className="footer">
        <p>
          &gt;_ built by <span>Seerat Irsh</span> · {new Date().getFullYear()} ·{' '}
          <span>React.js</span> · Futuristic Terminal Theme
        </p>
      </footer>
    </div>
  );
}
