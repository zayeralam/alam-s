import { useState, useEffect } from 'react'

const LINKS = [
  { label: 'Work',       href: '#work'       },
  { label: 'Open Source',href: '#opensource' },
  { label: 'Stack',      href: '#stack'      },
  { label: 'About',      href: '#about'      },
  { label: 'Contact',    href: '#contact'    },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: '64px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 4rem',
        background: scrolled ? 'rgba(247,244,239,0.94)' : 'transparent',
        borderBottom: scrolled ? '1px solid rgba(26,22,18,.10)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        transition: 'background 0.4s, border-color 0.4s',
      }}>
        {/* Wordmark */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Back to top">
          <span style={{ fontFamily: 'var(--serif)', fontSize: '1.125rem', fontWeight: 400, color: 'var(--t1)', letterSpacing: '-0.02em' }}>
            Zayer Alam
          </span>
        </button>

        {/* Desktop */}
        <nav className="nav-links" aria-label="Main navigation">
          {LINKS.map(l => (
            <button key={l.href} onClick={() => go(l.href)}
              style={{
                fontFamily: 'var(--mono)', fontSize: '0.625rem', letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'var(--t3)',
                background: 'none', border: 'none', cursor: 'pointer',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--t1)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--t3)')}
            >{l.label}</button>
          ))}
        </nav>

        {/* Burger */}
        <button className="nav-burger" onClick={() => setOpen(o => !o)}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: 'block', width: '20px', height: '1px', background: 'var(--t2)',
              transition: 'transform 0.22s, opacity 0.22s',
              ...(open && i === 0 ? { transform: 'translateY(6px) rotate(45deg)' } : {}),
              ...(open && i === 1 ? { opacity: 0 } : {}),
              ...(open && i === 2 ? { transform: 'translateY(-6px) rotate(-45deg)' } : {}),
            }} />
          ))}
        </button>
      </header>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          position: 'fixed', top: '64px', left: 0, right: 0, zIndex: 199,
          background: 'rgba(247,244,239,0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--rule)',
          padding: '0.5rem 1.5rem 1.5rem',
        }}>
          {LINKS.map(l => (
            <button key={l.href} onClick={() => go(l.href)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.12em',
                textTransform: 'uppercase', color: 'var(--t2)',
                background: 'none', border: 'none', borderBottom: '1px solid var(--rule)',
                cursor: 'pointer', padding: '0.9rem 0',
              }}
            >{l.label}</button>
          ))}
        </div>
      )}
    </>
  )
}
