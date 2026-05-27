import { ABOUT, EXPERIENCE } from '../data/content.js';

export default function About() {
  return (
    <section id="about" style={{
      minHeight: '100vh',
      padding: '120px 48px',
      maxWidth: 1400,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 96,
      alignItems: 'start',
    }}>
      <div>
        <p className="eyebrow" style={{ marginBottom: 32 }}>About</p>
        <h2 className="display" style={{
          fontSize: 'clamp(32px, 4.5vw, 56px)',
          maxWidth: '18ch',
        }}>
          {ABOUT.intro}
        </h2>
      </div>
      <div style={{ paddingTop: 80 }}>
        {ABOUT.body.map((para, i) => (
          <p key={i} className="body-text" style={{ marginBottom: 24 }}>{para}</p>
        ))}

        <div style={{ marginTop: 64 }}>
          <p className="eyebrow" style={{ marginBottom: 24 }}>Experience</p>
          {EXPERIENCE.map((exp, i) => (
            <div key={i} style={{
              padding: '20px 0',
              borderTop: '1px solid var(--rule)',
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: 16,
            }}>
              <div>
                <p style={{ fontWeight: 500, fontSize: 15 }}>{exp.role}</p>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>{exp.company} · {exp.location}</p>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 14, whiteSpace: 'nowrap' }}>{exp.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
