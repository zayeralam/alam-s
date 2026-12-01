import { useScrollReveal } from '../hooks/useScrollReveal'

const META = [
  { k:'Status',    v:'CS student, 1st year'        },
  { k:'Program',   v:'B.E. Computer Science'        },
  { k:'Institute', v:'PES Institute of Technology' },
  { k:'Location',  v:'India'                        },
  { k:'Batch',     v:'2025–2029'                    },
]

export default function About() {
  const { ref: lRef, visible: lVis } = useScrollReveal()
  const { ref: rRef, visible: rVis } = useScrollReveal()

  return (
    <section id="about" style={{ padding: 'var(--gap) 0', borderTop: '1px solid var(--rule)' }}>
      <div className="wrap">
        <div className="about-grid">

          {/* Left */}
          <div ref={lRef as React.RefObject<HTMLDivElement>}
            className={`rv${lVis ? ' in' : ''}`}>
            <div className="ty-label" style={{ marginBottom: '1.25rem' }}>About</div>
            <h2 style={{ fontFamily:'var(--serif)', fontWeight:400, fontSize:'clamp(1.75rem,2.5vw,2.25rem)', letterSpacing:'-0.025em', color:'var(--t1)', lineHeight:1.08, marginBottom:'2.5rem' }}>
              Mohammed<br />Zayer Alam
            </h2>

            {/* Photo — compact */}
            <div style={{ marginBottom:'2rem', position:'relative', aspectRatio:'1/1.1', maxWidth:'260px', overflow:'hidden', background:'var(--cream-dd)' }}>
              <img src="/photo.jpg" alt="Mohammed Zayer Alam"
                style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }}
                onError={e => { (e.currentTarget as HTMLImageElement).src = '/photo.svg' }}
              />
            </div>

            <div style={{ border:'1px solid var(--rule)' }}>
              {META.map((row, i) => (
                <div key={row.k} style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:'1rem', padding:'0.7rem 1rem', borderBottom: i<META.length-1?'1px solid var(--rule)':'none', background: i%2===0?'transparent':'var(--cream-d)' }}>
                  <span className="ty-label">{row.k}</span>
                  <span className="ty-data" style={{ color:'var(--t2)', textAlign:'right' }}>{row.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div ref={rRef as React.RefObject<HTMLDivElement>}
            className={`rv d1${rVis ? ' in' : ''}`}>
            <div style={{ display:'flex', flexDirection:'column', gap:'1.5rem' }}>
              <p className="ty-body-lg">
                I'm a first-year computer science student interested in how software works beneath its abstractions — the runtime, the compiler, the memory model, the hardware interface.
              </p>
              <p className="ty-body-lg">
                Most of my time goes into C++ and systems programming, following the LLVM codebase, experimenting with AI agent infrastructure, and building tools. Compiler infrastructure is particularly compelling because it sits at the junction of language design, performance, and hardware.
              </p>
              <p className="ty-body-lg">
                rewind-ai came from a real frustration with debugging AI agents — rebuilding the replay engine in Rust taught me more about systems programming than any structured exercise. The ClangIR PR was my first attempt at contributing to a production compiler, and the reviewer's feedback showed exactly what I need to understand better.
              </p>
              <p className="ty-body-lg">
                I'm not trying to look further along than I am. I'm a student who builds to understand, reads source code to learn, and thinks the most interesting engineering happens when you stop treating the abstraction as a given.
              </p>

              <div style={{ borderLeft:'2px solid var(--olive)', paddingLeft:'1.5rem', marginTop:'0.5rem' }}>
                <p style={{ fontFamily:'var(--serif)', fontStyle:'italic', fontWeight:400, fontSize:'1.0625rem', color:'var(--t2)', lineHeight:1.75, letterSpacing:'-0.01em' }}>
                  "I want to understand how the systems I use every day actually work — not just what they do, but why they were built the way they were."
                </p>
              </div>

              <div style={{ background:'var(--cream-d)', border:'1px solid var(--rule)', padding:'1.25rem', marginTop:'0.5rem' }}>
                <div className="ty-label" style={{ marginBottom:'0.5rem' }}>GitHub bio</div>
                <p style={{ fontFamily:'var(--mono)', fontSize:'0.75rem', fontWeight:300, letterSpacing:'0.03em', color:'var(--t3)', lineHeight:1.6, fontStyle:'italic' }}>
                  "I'm interested in how things are built, not just how to use them."
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
