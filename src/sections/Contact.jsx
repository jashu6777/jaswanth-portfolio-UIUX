import { PROFILE } from '../data/content.js';

export default function Contact() {
  return (
    <section style={{
      minHeight: '100vh',
      padding: '120px 48px',
      maxWidth: 1400,
      margin: '0 auto',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    }}>
      <p className="eyebrow" style={{ marginBottom: 32 }}>Contact</p>
      <h2 className="display" style={{
        fontSize: 'clamp(40px, 6vw, 88px)',
        marginBottom: 48,
        maxWidth: '16ch',
      }}>
        Have a clinical workflow<br/>that needs <em>better UX?</em>
      </h2>
      <a
        href={`mailto:${PROFILE.email}?subject=Project%20inquiry`}
        className="display"
        style={{
          fontSize: 'clamp(28px, 4vw, 56px)',
          color: 'var(--accent)',
          borderBottom: '1px solid var(--accent)',
          paddingBottom: 8,
          alignSelf: 'flex-start',
          fontStyle: 'italic',
        }}
      >
        {PROFILE.email}
      </a>

      <div style={{
        marginTop: 96,
        display: 'flex',
        gap: 48,
        flexWrap: 'wrap',
      }}>
        <div>
          <p className="eyebrow" style={{ marginBottom: 8 }}>Phone</p>
          <a href={`tel:${PROFILE.phone}`} style={{ fontSize: 16 }}>{PROFILE.phone}</a>
        </div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 8 }}>LinkedIn</p>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" style={{ fontSize: 16 }}>
            jaswanth-nalluri
          </a>
        </div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 8 }}>Location</p>
          <p style={{ fontSize: 16 }}>{PROFILE.location}</p>
        </div>
      </div>
    </section>
  );
}
