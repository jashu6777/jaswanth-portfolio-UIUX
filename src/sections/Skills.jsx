import { SKILLS } from '../data/content.js';

export default function Skills() {
  return (
    <section style={{
      minHeight: '100vh',
      padding: '120px 48px',
      maxWidth: 1400,
      margin: '0 auto',
    }}>
      <div style={{ marginBottom: 96 }}>
        <p className="eyebrow" style={{ marginBottom: 32 }}>Capabilities</p>
        <h2 className="display" style={{
          fontSize: 'clamp(32px, 4.5vw, 56px)',
          maxWidth: '20ch',
        }}>
          A toolkit shaped by <em>regulated industry.</em>
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 48,
      }}>
        {SKILLS.map((group) => (
          <div key={group.group} style={{ paddingTop: 24, borderTop: '1px solid var(--rule)' }}>
            <p className="eyebrow" style={{ marginBottom: 20 }}>{group.group}</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {group.items.map((item) => (
                <li key={item} style={{
                  fontSize: 16,
                  padding: '6px 0',
                  color: 'var(--ink-soft)',
                }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
