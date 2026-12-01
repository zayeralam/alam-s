export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark)', borderTop: '1px solid var(--dark-rule)', padding: '2rem 0' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'var(--serif)', fontWeight: 400, fontSize: '1rem', color: 'var(--dark-t1)', letterSpacing: '-0.015em' }}>
            Mohammed Zayer Alam
          </span>
          <span className="ty-cap" style={{ color: 'var(--dark-t3)' }}>C++ · Systems · Compiler Infrastructure · Open Source</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <a href="https://github.com/zayeralam" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'var(--mono)', fontSize: '0.625rem', color: 'var(--dark-t3)', letterSpacing: '0.08em', transition: 'color 0.18s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--olive-lt)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--dark-t3)')}
          >GitHub</a>
          <a href="mailto:zayeralam09@gmail.com"
            style={{ fontFamily: 'var(--mono)', fontSize: '0.625rem', color: 'var(--dark-t3)', letterSpacing: '0.08em', transition: 'color 0.18s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--olive-lt)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--dark-t3)')}
          >Email</a>
          <span className="ty-cap" style={{ color: 'var(--dark-t3)' }}>{new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  )
}
