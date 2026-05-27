import { PROJECTS } from '../data/content.js';

export default function Work() {
  return (
    <section id="work" style={{
      padding: '120px 48px',
      maxWidth: 1400,
      margin: '0 auto',
    }}>
      <div style={{ marginBottom: 96, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
        <div>
          <p className="eyebrow" style={{ marginBottom: 32 }}>Selected Work</p>
          <h2 className="display" style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', maxWidth: '12ch' }}>
            Five projects.<br/>One <em>through-line.</em>
          </h2>
        </div>
        <p className="body-text" style={{ paddingTop: 80 }}>
          From oncology touchscreens to consumer health apps, every project below shipped to real users under real constraints — measured by task time, error rates, accessibility audits, and SUS.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {PROJECTS.map((proj, i) => (
          <article
            key={proj.id}
            style={{
              padding: '64px 0',
              borderTop: '1px solid var(--rule)',
              display: 'grid',
              gridTemplateColumns: '120px 1fr 280px',
              gap: 48,
              alignItems: 'start',
            }}
          >
            <p className="eyebrow" style={{ paddingTop: 6 }}>
              {String(i + 1).padStart(2, '0')} / {proj.company}
            </p>
            <div>
              <h3 className="display" style={{
                fontSize: 'clamp(24px, 3vw, 36px)',
                marginBottom: 16,
                fontWeight: 500,
              }}>
                {proj.title}
              </h3>
              <p className="body-text">{proj.blurb}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                {proj.tags.map((tag) => (
                  <span key={tag} style={{
                    fontSize: 12,
                    padding: '4px 12px',
                    border: '1px solid var(--rule)',
                    borderRadius: 999,
                    color: 'var(--muted)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p className="eyebrow" style={{ marginBottom: 8 }}>Impact</p>
              <p className="display" style={{
                fontSize: 'clamp(24px, 2.5vw, 32px)',
                color: 'var(--accent)',
              }}>
                {proj.metric}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
