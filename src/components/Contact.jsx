import { personal } from '../data/portfolioData';

export default function Contact() {
  const links = [
    { label: 'EMAIL', value: personal.email, href: `mailto:${personal.email}` },
    { label: 'GITHUB', value: 'github.com/seeratirsh', href: personal.github },
    { label: 'LINKEDIN', value: 'linkedin.com/in/seeratirsh', href: personal.linkedin },
    { label: 'LOCATION', value: personal.location, href: null },
  ];

  return (
    <section id="contact">
      <div className="section-label">module_04</div>
      <h2 className="section-title">
        Get In <span>Touch</span>
      </h2>

      <div className="contact-grid">
        <div className="contact-info">
          {links.map(item =>
            item.href ? (
              <a key={item.label} href={item.href} className="contact-item" target="_blank" rel="noreferrer">
                <span className="contact-item-icon">[{item.label}]</span>
                <span className="contact-item-text">{item.value}</span>
              </a>
            ) : (
              <div key={item.label} className="contact-item">
                <span className="contact-item-icon">[{item.label}]</span>
                <span className="contact-item-text">{item.value}</span>
              </div>
            )
          )}
        </div>

        <div className="terminal-window">
          <div className="terminal-header">
            <div className="terminal-dot dot-red" />
            <div className="terminal-dot dot-yellow" />
            <div className="terminal-dot dot-green" />
            <span className="terminal-title">message.sh</span>
          </div>
          <div className="terminal-body">
            <div>
              <span className="cmd">$ </span>
              <span className="output">./send_message.sh</span>
            </div>
            <div style={{ height: '0.5rem' }} />
            <div>
              <span className="comment">
                # Open to SDE roles, freelance projects,
              </span>
            </div>
            <div>
              <span className="comment">
                # collabs, and interesting opportunities.
              </span>
            </div>
            <div style={{ height: '0.5rem' }} />
            <div>
              <span className="key">STATUS</span>
              <span className="output">  = </span>
              <span className="val" style={{ color: 'var(--green-bright)' }}>
                "actively_interviewing"
              </span>
            </div>
            <div>
              <span className="key">RESPONSE</span>
              <span className="output"> = </span>
              <span className="val">"within 24 hours"</span>
            </div>
            <div>
              <span className="key">PREFERRED</span>
              <span className="output"> = </span>
              <span className="val">"email or LinkedIn"</span>
            </div>
            <div style={{ height: '0.5rem' }} />
            <div>
              <span className="cmd">$ </span>
              <span className="output" style={{ color: 'var(--green-bright)' }}>
                ✓ message sent successfully
              </span>
              <span className="cursor-blink" style={{
                display: 'inline-block',
                width: '8px',
                height: '1em',
                background: 'var(--green-bright)',
                marginLeft: '4px',
                animation: 'blink 1s step-end infinite',
                verticalAlign: 'text-bottom',
              }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
