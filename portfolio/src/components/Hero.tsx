import { useEffect, useState, useRef } from 'react'

/* ── Animated number counter ────────────────────────────────────────────────── */
function Counter({ to, label }: { to: string; label: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
      <span style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(1.5rem,3vw,2.25rem)', fontWeight: 400, color: 'var(--t1)', letterSpacing: '-0.02em', lineHeight: 1 }}>{to}</span>
      <span className="ty-label">{label}</span>
    </div>
  )
}

/* ── Marquee ticker ─────────────────────────────────────────────────────────── */
function Ticker() {
  const items = ['C++ Systems Programming', 'Compiler Infrastructure', 'LLVM · ClangIR', 'AI Agent Engineering', 'Open Source', 'Developer Tooling', 'Rust · Python', 'Performance & Memory']
  const doubled = [...items, ...items]
  return (
    <div style={{ overflow: 'hidden', borderTop: '1px solid var(--rule)', borderBottom: '1px solid var(--rule)', padding: '0.9rem 0', background: 'var(--cream-d)' }}>
      <div style={{
        display: 'flex', gap: '3rem', whiteSpace: 'nowrap',
        animation: 'ticker 32s linear infinite',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{ fontFamily: 'var(--mono)', fontSize: '0.625rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--t3)', flexShrink: 0 }}>
            {item}
            <span style={{ color: 'var(--olive)', marginLeft: '1.5rem' }}>·</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes ticker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @media(prefers-reduced-motion:reduce){ .ticker-track{animation:none!important} }
      `}</style>
    </div>
  )
}

/* ── Abstract lines decoration ─────────────────────────────────────────────── */
function AbstractLines() {
  return (
    <svg viewBox="0 0 400 500" style={{ position: 'absolute', right: 0, top: 0, width: '45%', height: '100%', opacity: 0.04 }} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 20 }, (_, i) => (
        <line key={i} x1={i * 22} y1="0" x2={i * 22 + 60} y2="500" stroke="#1A1612" strokeWidth="1" />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={i * 38 + 20} cy={i * 42 + 30} r="2" fill="#7D9A3C" />
      ))}
    </svg>
  )
}

export default function Hero() {
  const [vis, setVis] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const t = setTimeout(() => setVis(true), 80)
    return () => clearTimeout(t)
  }, [])

  /* Magnetic cursor blob */
  useEffect(() => {
    const hero = heroRef.current
    const blob = cursorRef.current
    if (!hero || !blob) return
    let raf = 0
    let tx = 0, ty = 0, cx = 0, cy = 0
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect()
      tx = e.clientX - rect.left - 60
      ty = e.clientY - rect.top - 60
    }
    const animate = () => {
      cx += (tx - cx) * 0.08
      cy += (ty - cy) * 0.08
      blob.style.transform = `translate(${cx}px,${cy}px)`
      raf = requestAnimationFrame(animate)
    }
    hero.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(animate)
    return () => { hero.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  const f = (d: number): React.CSSProperties => ({
    opacity: vis ? 1 : 0,
    transform: vis ? 'none' : 'translateY(20px)',
    transition: `opacity 1s var(--ease-out) ${d}ms, transform 1s var(--ease-out) ${d}ms`,
  })

  return (
    <>
      <section ref={heroRef} className="hero-outer" aria-label="Introduction">
        <AbstractLines />

        {/* Cursor blob */}
        <div ref={cursorRef} aria-hidden="true" style={{
          position: 'absolute', top: 0, left: 0,
          width: '120px', height: '120px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(125,154,60,0.18) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 1,
          transition: 'opacity 0.3s',
        }} />

        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 420px',
            gap: '4rem',
            minHeight: '100svh',
            alignItems: 'center',
            paddingTop: '7rem',
            paddingBottom: '5rem',
          }} className="hero-inner-grid">

            {/* Left — text */}
            <div>
              {/* Byline */}
              <div style={{ ...f(60), display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
                <span className="ty-label" style={{ color: 'var(--t3)' }}>Mohammed Zayer Alam</span>
                <span style={{ width: '20px', height: '1px', background: 'var(--rule)', display: 'inline-block' }} />
                <span className="ty-label">CS Student · PES Institute of Technology · 2025–2029</span>
              </div>

              {/* Headline */}
              <h1 style={{ ...f(160), maxWidth: '700px', marginBottom: '2rem' }}>
                <span className="ty-hero" style={{ display: 'block', color: 'var(--t1)' }}>
                  Curious about<br />
                  <em style={{ fontStyle: 'italic', color: 'var(--t3)' }}>what happens</em><br />
                  underneath.
                </span>
              </h1>

              <p style={{
                ...f(280),
                fontFamily: 'var(--sans)', fontSize: '1.0625rem', fontWeight: 300,
                lineHeight: 1.78, color: 'var(--t2)',
                maxWidth: '480px', marginBottom: '0.9rem',
              }}>
                Computer science student exploring systems programming, C++, compiler infrastructure, and the engineering beneath the abstractions.
              </p>

              <p style={{
                ...f(340),
                fontFamily: 'var(--mono)', fontSize: '0.6875rem', fontWeight: 300,
                letterSpacing: '0.04em', color: 'var(--t4)',
                marginBottom: '3rem',
              }}>
                Building. Learning. Understanding systems one layer deeper.
              </p>

              {/* Links */}
              <div style={{ ...f(420), display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <a href="https://github.com/zayeralam" target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                    fontFamily: 'var(--mono)', fontSize: '0.6875rem', letterSpacing: '0.06em',
                    color: 'var(--t1)', background: 'var(--t1)',
                    padding: '0.6rem 1.25rem',
                    transition: 'background 0.2s, color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--olive)'; e.currentTarget.style.color = '#fff' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--t1)'; e.currentTarget.style.color = 'var(--cream)' }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'inherit' }}><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                  <span style={{ color: 'var(--cream)' }}>github/zayeralam</span>
                </a>
                <a href="mailto:zayeralam09@gmail.com"
                  style={{ fontFamily: 'var(--mono)', fontSize: '0.6875rem', letterSpacing: '0.04em', color: 'var(--t3)', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--olive)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--t3)')}
                >zayeralam09@gmail.com</a>
              </div>

              {/* Stats */}
              <div style={{ ...f(520), display: 'flex', gap: '3rem', marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid var(--rule)', flexWrap: 'wrap' }}>
                <Counter to="4+" label="Projects" />
                <Counter to="1" label="Open PR · LLVM" />
                <Counter to="Rust+Python" label="rewind-ai stack" />
                <Counter to="2025" label="Started" />
              </div>
            </div>

            {/* Right — photo */}
            <div style={{ ...f(220), position: 'relative' }} className="hero-photo-col">
              {/* Photo frame */}
              <div style={{
                position: 'relative',
                aspectRatio: '3/4',
                overflow: 'hidden',
                background: 'var(--cream-dd)',
              }}>
                <img
                  src="/photo.jpg"
                  alt="Mohammed Zayer Alam"
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    filter: 'contrast(1.02) saturate(0.9)',
                  }}
                  onError={e => { (e.currentTarget as HTMLImageElement).src = '/photo.svg' }}
                />
                {/* Overlay annotation */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '1.25rem',
                  background: 'linear-gradient(to top, rgba(26,22,18,0.65) 0%, transparent 100%)',
                }}>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.5875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(247,244,239,0.7)' }}>
                    PES Institute of Technology · India
                  </div>
                </div>
              </div>

              {/* Floating label */}
              <div style={{
                position: 'absolute', top: '1.5rem', right: '-1rem',
                background: 'var(--olive)', color: '#fff',
                padding: '0.4rem 0.75rem',
                fontFamily: 'var(--mono)', fontSize: '0.5625rem',
                letterSpacing: '0.12em', textTransform: 'uppercase',
                transform: 'rotate(90deg)', transformOrigin: 'right top',
              }}>
                Systems · Compilers · C++
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          opacity: vis ? 0.5 : 0, transition: 'opacity 1s 1.2s',
        }}>
          <div style={{
            width: '1px', height: '40px',
            background: 'linear-gradient(to bottom, var(--t3), transparent)',
            animation: 'scroll-cue 2s ease-in-out infinite',
          }} />
        </div>
        <style>{`
          @keyframes scroll-cue { 0%,100%{opacity:.4;transform:scaleY(1)} 50%{opacity:.9;transform:scaleY(0.6)} }
          @media(max-width:900px){ .hero-inner-grid{grid-template-columns:1fr!important} .hero-photo-col{max-width:320px;margin:0 auto} }
          @media(prefers-reduced-motion:reduce){ @keyframes scroll-cue{0%,100%{}} }
        `}</style>
      </section>

      <Ticker />
    </>
  )
}
