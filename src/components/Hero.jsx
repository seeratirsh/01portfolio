import { useState, useEffect } from 'react';
import { personal } from '../data/portfolioData';

const roles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'SDE Aspirant',
  'ECE Graduate 2026',
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[roleIdx];
    let i = displayed.length;

    if (typing) {
      if (i < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, i + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (i > 0) {
        const t = setTimeout(() => setDisplayed(target.slice(0, i - 1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIdx(prev => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIdx]);

  return (
    <section className="hero" id="hero">
      <div className="hero-prompt">
        <span style={{ color: 'var(--green-bright)' }}>visitor@portfolio</span>
        <span style={{ color: 'var(--text-muted)' }}>:</span>
        <span style={{ color: 'var(--cyan)' }}>~</span>
        <span style={{ color: 'var(--text-muted)' }}>$</span>
        <span style={{ color: 'var(--text-secondary)', marginLeft: '0.3rem' }}>whoami</span>
      </div>

      <h1 className="hero-name">
        <span className="accent">Seerat</span>{' '}Irsh
      </h1>

      <div className="hero-title">
        &gt; {displayed}
        <span className="cursor-blink" />
      </div>

      <div className="hero-subtitle">{personal.subtitle}</div>

      <div className="hero-meta">
        <div className="hero-meta-item">
          <span className="label">University</span>
          <span className="value">GD Goenka University</span>
        </div>
        <div className="hero-meta-item">
          <span className="label">CGPA</span>
          <span className="value">{personal.cgpa} / 10</span>
        </div>
        <div className="hero-meta-item">
          <span className="label">Location</span>
          <span className="value">{personal.location}</span>
        </div>
        <div className="hero-meta-item">
          <span className="label">Status</span>
          <span className="value" style={{ color: 'var(--green-bright)' }}>
            OPEN_TO_WORK
          </span>
        </div>
      </div>

      <div className="hero-cta">
        <a href="#projects" className="btn-primary">
          ./view_projects.sh
        </a>
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          cat github.md
        </a>
        <a href="#contact" className="btn-secondary">
          ping me
        </a>
      </div>
    </section>
  );
}
