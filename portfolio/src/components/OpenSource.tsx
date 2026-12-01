import { useScrollReveal } from '../hooks/useScrollReveal'

export default function OpenSource() {
  const { ref: hRef, visible: hVis } = useScrollReveal()
  const { ref: prRef, visible: prVis } = useScrollReveal()
  const { ref: lRef, visible: lVis } = useScrollReveal()

  return (
    <section id="opensource" style={{ padding: 'var(--gap) 0', background: 'var(--dark)', color: 'var(--dark-t1)' }}>
      <div className="wrap">

        {/* Header */}
        <div ref={hRef as React.RefObject<HTMLDivElement>}
          className={`sec-head rv${hVis ? ' in' : ''}`}
          style={{ borderBottom: '1px solid var(--dark-rule)', paddingBottom: '3rem', marginBottom: '4rem' }}>
          <div>
            <div className="ty-label" style={{ marginBottom: '1.25rem', color: 'var(--dark-t3)' }}>Open Source</div>
            <h2 className="ty-h2" style={{ color: 'var(--dark-t1)' }}>Contribution trail</h2>
          </div>
          <p style={{ fontFamily: 'var(--sans)', fontSize: '0.9375rem', fontWeight: 300, lineHeight: 1.75, color: 'var(--dark-t2)', maxWidth: '440px', paddingTop: '0.5rem' }}>
            An honest record — not a trophy wall. A first real attempt at contributing to compiler infrastructure.
          </p>
        </div>

        {/* PR — centrepiece */}
        <div ref={prRef as React.RefObject<HTMLDivElement>}
          className={`rv${prVis ? ' in' : ''}`}
          style={{ marginBottom: '4rem' }}>

          <div className="oss-pr">
            {/* Left */}
            <div className="oss-cell">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '0.5625rem', letterSpacing: '0.12em', textTransform: 'uppercase', border: '1px solid rgba(200,160,60,.4)', color: 'rgba(200,160,60,.9)', padding: '0.2rem 0.5rem' }}>
                  open pull request
                </span>
                <span className="ty-label" style={{ color: 'var(--dark-t3)' }}>llvm/llvm-project · PR #217326</span>
              </div>

              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '1.375rem', letterSpacing: '-0.015em', color: 'var(--dark-t1)', lineHeight: 1.25, marginBottom: '1.25rem' }}>
                [CIR][X86] Add support for<br />vfmadd and vfmaddsub builtins
              </h3>

              <p style={{ fontFamily: 'var(--sans)', fontSize: '0.9375rem', fontWeight: 300, lineHeight: 1.75, color: 'var(--dark-t2)', marginBottom: '1.5rem' }}>
                An attempt to add ClangIR support for the x86 FMA intrinsics — <code style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--dark-t2)' }}>__builtin_ia32_vfmadd*</code> and <code style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--dark-t2)' }}>__builtin_ia32_vfmaddsubp*</code>. ClangIR is a high-level MLIR-based IR for Clang.
              </p>

              {/* Honest status */}
              <div style={{ background: 'var(--dark-s2)', border: '1px solid var(--dark-rule)', padding: '1.25rem', marginBottom: '1.5rem' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.5875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--olive-lt)', marginBottom: '0.6rem' }}>
                  Where this stands
                </div>
                <p style={{ fontFamily: 'var(--sans)', fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.72, color: 'var(--dark-t2)' }}>
                  The initial approach was flagged as incorrect by a reviewer: the PR wasn't built with <code style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--dark-t2)' }}>-DCLANG_ENABLE_CIR=ON</code>, so the changes weren't exercised and the test wasn't run. The reviewer provided detailed guidance on the correct location. This PR is open and needs revision.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem 2rem', marginBottom: '1.5rem' }}>
                {[['Project','LLVM / ClangIR'],['Target','X86 builtin lowering'],['IR system','ClangIR (MLIR-based)'],['Status','Open — needs revision']].map(([k,v])=>(
                  <div key={k}>
                    <div className="ty-label" style={{ color: 'var(--dark-t3)', marginBottom: '0.2rem' }}>{k}</div>
                    <div className="ty-data" style={{ color: 'var(--dark-t2)' }}>{v}</div>
                  </div>
                ))}
              </div>

              <a href="https://github.com/llvm/llvm-project/pull/217326" target="_blank" rel="noopener noreferrer"
                className="lk lk-dark">
                <GhIcon /> View PR #217326 <ExtIcon />
              </a>
            </div>

            {/* Right — technical context */}
            <div className="oss-cell" style={{ background: 'var(--dark-s2)' }}>
              <div className="ty-label" style={{ color: 'var(--dark-t3)', marginBottom: '1.5rem' }}>Technical context</div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.5875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--olive-lt)', marginBottom: '0.5rem' }}>What is ClangIR?</div>
                  <p style={{ fontFamily: 'var(--sans)', fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.72, color: 'var(--dark-t2)' }}>
                    ClangIR is an ongoing effort to build a high-level IR for Clang using MLIR. Rather than lowering directly to LLVM IR, ClangIR preserves higher-level C/C++ constructs for analysis and optimisation.
                  </p>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.5875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--olive-lt)', marginBottom: '0.5rem' }}>What are vfmadd builtins?</div>
                  <p style={{ fontFamily: 'var(--sans)', fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.72, color: 'var(--dark-t2)' }}>
                    AVX-512 FMA intrinsics for fused multiply-add on packed floating-point vectors. Supporting them in ClangIR requires adding lowering in the ClangIR X86 builtin handler rather than forwarding to the existing CodeGen path.
                  </p>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: '0.5875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--olive-lt)', marginBottom: '0.5rem' }}>What comes next</div>
                  <p style={{ fontFamily: 'var(--sans)', fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.72, color: 'var(--dark-t2)' }}>
                    Rebuild with <code style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem' }}>-DCLANG_ENABLE_CIR=ON</code>, add proper case handling in the CIR X86 builtin lowering pass, verify test fails without the change and passes with it, then resubmit.
                  </p>
                </div>

                {/* Code block */}
                <div>
                  <div className="ty-label" style={{ color: 'var(--dark-t3)', marginBottom: '0.6rem' }}>Reviewer-suggested location</div>
                  <div style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid var(--dark-rule)', padding: '1rem', overflowX: 'auto', borderRadius: '1px' }}>
                    <pre style={{ fontFamily: 'var(--mono)', fontSize: '0.5875rem', color: 'var(--dark-t2)', lineHeight: 1.75, margin: 0 }}>{`case X86::BI__builtin_ia32_vfmaddph512_mask:
case X86::BI__builtin_ia32_vfmaddph512_maskz:
case X86::BI__builtin_ia32_vfmaddps512_mask:
case X86::BI__builtin_ia32_vfmaddsubph512_mask:
// ... and vfmaddsubp* variants
  // → add CIR instruction generation here`}</pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning context */}
        <div ref={lRef as React.RefObject<HTMLDivElement>}
          className={`rv${lVis ? ' in' : ''} oss-bottom`}
          style={{ borderTop: '1px solid var(--dark-rule)', paddingTop: '2.5rem', display: 'grid', gridTemplateColumns: '260px 1fr', gap: '4rem' }}>

          <div>
            <div className="ty-label" style={{ color: 'var(--dark-t3)', marginBottom: '1rem' }}>Also following</div>
            {[
              { n:'LLVM Project',  h:'https://github.com/llvm/llvm-project', d:'Compiler infrastructure monorepo' },
              { n:'ClangIR',       h:'https://github.com/llvm/clangir',       d:'MLIR-based Clang IR' },
              { n:'LLVM Discourse',h:'https://discourse.llvm.org/',            d:'RFCs and design discussion' },
            ].map(l=>(
              <div key={l.n} style={{ marginBottom: '1rem' }}>
                <a href={l.h} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily:'var(--mono)', fontSize:'0.75rem', color:'var(--dark-t2)', display:'block', marginBottom:'0.15rem', transition:'color 0.18s' }}
                  onMouseEnter={e=>(e.currentTarget.style.color='var(--olive-lt)')}
                  onMouseLeave={e=>(e.currentTarget.style.color='var(--dark-t2)')}
                >{l.n}</a>
                <span className="ty-cap" style={{ color:'var(--dark-t3)' }}>{l.d}</span>
              </div>
            ))}
          </div>

          <div style={{ maxWidth: '560px' }}>
            <div className="ty-label" style={{ color: 'var(--dark-t3)', marginBottom: '0.75rem' }}>Reflection</div>
            <p style={{ fontFamily:'var(--sans)', fontSize:'0.9375rem', fontWeight:300, lineHeight:1.78, color:'var(--dark-t2)' }}>
              This was my first real attempt at contributing to a large open-source compiler. The PR was wrong — but submitting it and receiving the review taught me more about how ClangIR is structured, how the build system must be configured, and what the correct approach is than any amount of reading alone would have. The revision is in progress.
            </p>
          </div>
        </div>

      </div>

      <style>{`
        .oss-bottom { display:grid!important; }
        @media(max-width:768px){ .oss-bottom{grid-template-columns:1fr!important;gap:2rem!important} }
      `}</style>
    </section>
  )
}

function GhIcon() {
  return <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
}
function ExtIcon() {
  return <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>
}
