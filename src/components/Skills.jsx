import { skills } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label">module_01</div>
      <h2 className="section-title">
        Tech <span>Stack</span>
      </h2>

      <div className="terminal-window" style={{ marginBottom: '2.5rem' }}>
        <div className="terminal-header">
          <div className="terminal-dot dot-red" />
          <div className="terminal-dot dot-yellow" />
          <div className="terminal-dot dot-green" />
          <span className="terminal-title">skills.json</span>
        </div>
        <div className="terminal-body">
          <div>
            <span className="cmd">$ </span>
            <span className="output">cat skills.json | jq '.summary'</span>
          </div>
          <div>
            <span className="key">"core"</span>
            <span className="output">: </span>
            <span className="val">"MERN Stack, Node.js, Express, MongoDB"</span>
          </div>
          <div>
            <span className="key">"learning"</span>
            <span className="output">: </span>
            <span className="val">"DSA in Java, React Advanced, System Design"</span>
          </div>
          <div>
            <span className="key">"certs"</span>
            <span className="output">: </span>
            <span className="val">"Oracle OCI, JP Morgan, Deloitte (Forage)"</span>
          </div>
          <div>
            <span className="comment">// Full stack → building real products since 2023</span>
          </div>
        </div>
      </div>

      <div className="skills-grid">
        {skills.map((group, i) => (
          <div key={i} className="skill-card">
            <div className="skill-category">{group.category}</div>
            <div className="skill-tags">
              {group.items.map(item => (
                <span key={item} className="skill-tag">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
