import { PROFILE } from '../data/content.js';

export default function Nav() {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      padding: '24px 48px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 100,
      mixBlendMode: 'difference',
      color: '#f4f1ec',
    }}>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 500, letterSpacing: '-0.01em' }}>
        Jaswanth Nalluri
      </span>
      <div style={{ display: 'flex', gap: 32, fontSize: 13, letterSpacing: '0.05em' }}>
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href={`mailto:${PROFILE.email}`}>Contact</a>
      </div>
    </nav>
  );
}
