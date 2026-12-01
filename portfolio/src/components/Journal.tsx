import { useScrollReveal } from '../hooks/useScrollReveal'

const TOPICS = ['C++ internals','LLVM optimisation passes','ClangIR — the revision','Rust & PyO3 patterns','memory model notes','debugging AI agents','WAL architecture','build system notes']

export default function Journal() {
  const { ref: hRef, visible: hVis } = useScrollReveal()
  const { ref: bRef, visible: bVis } = useScrollReveal()

  return (
    <section style={{ padding: 'var(--gap) 0', background: 'var(--cream-d)', borderTop: '1px solid var(--rule)' }}>
      <div className="wrap">
        <div ref={hRef as React.RefObject<HTMLDivElement>}
          className={`sec-head rv${hVis ? ' in' : ''}`}>
          <div>
            <div className="ty-label" style={{ marginBottom:'1.25rem' }}>Engineering Journal</div>
            <h2 className="ty-h2">Notes &amp; experiments</h2>
          </div>
          <p className="ty-body" style={{ maxWidth:'440px', paddingTop:'0.5rem' }}>
            A space for technical writing: debugging discoveries, project updates, compiler explorations, and observations from reading large codebases.
          </p>
        </div>

        <div ref={bRef as React.RefObject<HTMLDivElement>}
          className={`rv${bVis ? ' in' : ''}`}
          style={{ border:'1px solid var(--rule)', background:'var(--cream)', overflow:'hidden' }}>

          {/* Placeholder grid */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', borderBottom:'1px solid var(--rule)' }} aria-hidden="true">
            {[0.15,0.28,0.1,0.22].map((o,i)=>(
              <div key={i} style={{ padding:'1.25rem', borderRight: i<3?'1px solid var(--rule)':'none' }}>
                <div style={{ height:'6px', background:`rgba(125,154,60,${o})`, marginBottom:'0.6rem' }} />
                <div style={{ height:'5px', width:'75%', background:`rgba(26,22,18,${o*0.3})`, marginBottom:'0.4rem' }} />
                <div style={{ height:'5px', width:'55%', background:`rgba(26,22,18,${o*0.18})` }} />
              </div>
            ))}
          </div>

          <div style={{ padding:'2.5rem', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'3rem' }}>
            <div>
              <div className="ty-label" style={{ color:'var(--olive)', marginBottom:'0.75rem' }}>// writing in progress</div>
              <p className="ty-body">Notes and experiments will appear here when they're clear enough to be worth sharing.</p>
            </div>
            <div>
              <div className="ty-label" style={{ marginBottom:'0.75rem' }}>Anticipated topics</div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:'0.5rem 1.5rem' }}>
                {TOPICS.map(t=><span key={t} className="ty-cap" style={{ color:'var(--t4)' }}>{t}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
