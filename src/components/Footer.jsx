export default function Footer() {
  return (
    <footer style={{
      padding: '48px',
      borderTop: '1px solid var(--rule)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      maxWidth: 1400,
      margin: '0 auto',
      fontSize: 13,
      color: 'var(--muted)',
    }}>
      <p>© 2026 Jaswanth Nalluri</p>
      <p>Built with React Three Fiber · Vite</p>
    </footer>
  );
}
