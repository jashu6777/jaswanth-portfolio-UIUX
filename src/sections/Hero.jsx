import { PROFILE } from '../data/content.js';

export default function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      padding: '0 48px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      maxWidth: 1400,
      margin: '0 auto',
    }}>
      <p className="eyebrow" style={{ marginBottom: 24 }}>
        Portfolio · 2026
      </p>
      <h1 className="display" style={{
        fontSize: 'clamp(48px, 8vw, 112px)',
        marginBottom: 32,
        maxWidth: '14ch',
      }}>
        Designing interfaces<br/>where a missed tap<br/>can mean a <em>missed dose.</em>
      </h1>
      <div style={{ display: 'flex', gap: 48, alignItems: 'baseline', flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow" style={{ marginBottom: 6 }}>Currently</p>
          <p style={{ fontSize: 16 }}>UI/UX Engineer · McKesson</p>
        </div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 6 }}>Based in</p>
          <p style={{ fontSize: 16 }}>{PROFILE.location}</p>
        </div>
        <div>
          <p className="eyebrow" style={{ marginBottom: 6 }}>Focus</p>
          <p style={{ fontSize: 16 }}>Medical devices · Regulated UX · Design systems</p>
        </div>
      </div>
      <div style={{ marginTop: 'auto', paddingTop: 96, paddingBottom: 48 }}>
        <p className="eyebrow">Scroll</p>
      </div>
    </section>
  );
}
