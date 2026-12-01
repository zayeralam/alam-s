import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const { ref, visible } = useScrollReveal()

  return (
    <section id="contact" style={{ padding: 'var(--gap) 0', background: 'var(--dark)', color: 'var(--dark-t1)', borderTop: 'none' }}>
      <div className="wrap">
        <div ref={ref as React.RefObject<HTMLDivElement>}
          className={`rv${visible ? ' in' : ''}`}>

          <div className="ty-label" style={{ color: 'var(--dark-t3)', marginBottom: '1.5rem' }}>Contact</div>

          <h2 style={{
            fontFamily: 'var(--serif)', fontWeight: 400,
            fontSize: 'clamp(2.5rem,6vw,5.5rem)',
            letterSpacing: '-0.03em', lineHeight: 0.97,
            color: 'var(--dark-t1)',
            maxWidth: '750px', marginBottom: '4rem',
          }}>
            Curious about<br />
            <em style={{ fontStyle: 'italic', color: 'var(--dark-t2)' }}>a project</em><br />
            or idea?
          </h2>

          <div className="contact-pair">
            <a href="mailto:zayeralam09@gmail.com" className="contact-cell">
              <span className="ty-label" style={{ color: 'var(--dark-t3)' }}>Email</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.8125rem', color: 'var(--olive-lt)', letterSpacing: '0.02em' }}>
                zayeralam09@gmail.com
              </span>
              <span className="ty-cap" style={{ color: 'var(--dark-t3)' }}>For project discussions, open source, or anything engineering</span>
            </a>
            <a href="https://github.com/zayeralam" target="_blank" rel="noopener noreferrer" className="contact-cell">
              <span className="ty-label" style={{ color: 'var(--dark-t3)' }}>GitHub</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--olive-lt)" aria-hidden="true">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.8125rem', color: 'var(--olive-lt)', letterSpacing: '0.02em' }}>
                  github/zayeralam
                </span>
              </span>
              <span className="ty-cap" style={{ color: 'var(--dark-t3)' }}>Source code, projects, and contributions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
