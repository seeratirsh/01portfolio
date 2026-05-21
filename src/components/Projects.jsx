import { projects } from '../data/portfolioData';

const statusClass = {
  LIVE: 'status-live',
  DEPLOYED: 'status-deployed',
  HACKATHON: 'status-hackathon',
};

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label">module_02</div>
      <h2 className="section-title">
        <span>Projects</span>.exe
      </h2>

      <div className="projects-grid">
        {projects.map(p => (
          <div key={p.id} className={`project-card${p.highlight ? ' highlight' : ''}`}>
            <div className="project-header">
              <div>
                <div className="project-name">{p.name}</div>
                <div className="project-tagline">{p.tagline}</div>
              </div>
              <span className={`project-status ${statusClass[p.status]}`}>
                {p.status}
              </span>
            </div>

            <p className="project-desc">{p.description}</p>

            <div className="project-tech">
              {p.tech.map(t => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>

            <div className="project-links">
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="project-link">
                  ↗ live
                </a>
              )}
              <a href={p.github} target="_blank" rel="noreferrer" className="project-link">
                &lt;/&gt; source
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
