import Nav        from './components/Nav'
import Hero       from './components/Hero'
import Interests  from './components/Interests'
import Projects   from './components/Projects'
import OpenSource from './components/OpenSource'
import Stack      from './components/Stack'
import About      from './components/About'
import Journal    from './components/Journal'
import Contact    from './components/Contact'
import Footer     from './components/Footer'

export default function App() {
  return (
    <>
      {/* Skip nav */}
      <a href="#work"
        style={{
          position: 'fixed', top: '-80px', left: '1rem', zIndex: 9999,
          background: 'var(--olive)', color: '#fff',
          fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.08em',
          padding: '0.5rem 1rem', transition: 'top 0.2s',
          border: 'none',
        }}
        onFocus={e => (e.currentTarget.style.top = '1rem')}
        onBlur={e => (e.currentTarget.style.top = '-80px')}
      >
        Skip to main content
      </a>

      <Nav />

      <main>
        <Hero />
        <Interests />
        <Projects />
        <OpenSource />
        <Stack />
        <About />
        <Journal />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
