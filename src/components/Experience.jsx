import { experience, certifications } from '../data/portfolioData';

const badgeClass = {
  INTERNSHIP: 'badge-internship',
  LEADERSHIP: 'badge-leadership',
};

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label">module_03</div>
      <h2 className="section-title">
        Experience <span>&amp;</span> Leadership
      </h2>

      <div className="experience-list">
        {experience.map((exp, i) => (
          <div key={i} className="exp-card">
            <span className={`exp-type-badge ${badgeClass[exp.type]}`}>
              {exp.type}
            </span>
            <div className="exp-role">{exp.role}</div>
            <div className="exp-company">{exp.company}</div>
            <div className="exp-meta">
              <span>📍 {exp.location}</span>
              <span>🗓 {exp.period}</span>
            </div>
            <ul className="exp-points">
              {exp.points.map((pt, j) => (
                <li key={j}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div style={{ marginTop: '3rem' }}>
        <div className="section-label" style={{ marginBottom: '1.2rem' }}>certifications</div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1rem',
          }}
        >
          {certifications.map((cert, i) => (
            <div
              key={i}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                padding: '1rem 1.2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.3rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.82rem',
                  color: 'var(--text-primary)',
                  fontWeight: 500,
                }}
              >
                {cert.name}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {cert.issuer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
