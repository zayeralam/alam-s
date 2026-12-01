import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const ITEMS = [
  { n:'01', area:'Systems Programming',      body:'Writing software close to the hardware — memory layout, process boundaries, OS primitives, and the deliberate choices that make programs reliable and fast.', tags:['C++','Linux','Memory'] },
  { n:'02', area:'Compiler Infrastructure',  body:'How source text becomes executable instructions. Parsing, IR design, optimisation passes — and the pipeline that LLVM and Clang have built into something genuinely reusable.', tags:['LLVM','Clang','ClangIR'] },
  { n:'03', area:'C++ Engineering',          body:'Modern C++17 and C++20 — move semantics, constexpr, concepts, ranges. Where expressing the right idea and generating efficient machine code converge.', tags:['C++17','C++20','Templates'] },
  { n:'04', area:'AI Agent Engineering',     body:'Building infrastructure around LLM-based agents. Deterministic replay, guardrails, cost tracking — the engineering that makes AI systems debuggable and testable.', tags:['Agents','Rust','PyO3'] },
  { n:'05', area:'Developer Tooling',        body:'Language servers, debuggers, build systems, static analysers — compelling because they sit at the intersection of deep language knowledge and usability.', tags:['Clangd','LSP','GDB'] },
  { n:'06', area:'Performance & Memory',     body:'Profiling, allocator design, cache behavior, and the measurement-first discipline that separates meaningful optimisation from guessing.', tags:['Profiling','Allocators','Benchmarks'] },
]

function Row({ item, delay }: { item: typeof ITEMS[0]; delay: number }) {
  const [on, setOn] = useState(false)
  const { ref, visible } = useScrollReveal('-20px')

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}
      className={`ix-row rv${visible ? ' in' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}>

      <span className="ty-label" style={{ color: on ? 'var(--olive)' : 'var(--t4)', transition: 'color 0.2s', paddingTop: '3px' }}>
        {item.n}
      </span>

      <div>
        <div style={{
          fontFamily: 'var(--serif)', fontWeight: 400,
          fontSize: 'clamp(1rem,1.5vw,1.125rem)',
          letterSpacing: '-0.01em', lineHeight: 1.2,
          color: on ? 'var(--t1)' : 'var(--t2)',
          transition: 'color 0.2s',
          marginBottom: on ? '0.6rem' : '0',
        }}>{item.area}</div>
        <div style={{
          fontFamily: 'var(--sans)', fontSize: '0.875rem', fontWeight: 300,
          lineHeight: 1.72, color: 'var(--t3)',
          maxHeight: on ? '80px' : '0',
          overflow: 'hidden', opacity: on ? 1 : 0,
          transition: 'max-height 0.4s var(--ease-out), opacity 0.3s ease',
        }}>{item.body}</div>
      </div>

      <div className="ix-tags" style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', alignItems: 'flex-end', paddingTop: '3px' }}>
        {item.tags.map(t => (
          <span key={t} className="ty-label" style={{ color: on ? 'var(--olive)' : 'var(--t4)', transition: 'color 0.2s' }}>{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Interests() {
  const { ref, visible } = useScrollReveal()
  return (
    <section style={{ padding: 'var(--gap) 0', borderTop: '1px solid var(--rule)' }}>
      <div className="wrap">
        <div ref={ref as React.RefObject<HTMLDivElement>}
          className={`sec-head rv${visible ? ' in' : ''}`}>
          <div>
            <div className="ty-label" style={{ marginBottom: '1.25rem' }}>What I explore</div>
            <h2 className="ty-h2">Engineering interests</h2>
          </div>
          <p className="ty-body" style={{ maxWidth: '480px', paddingTop: '0.5rem' }}>
            Not a skills matrix. These are the areas I keep returning to — reading, building, thinking about. Hover to expand.
          </p>
        </div>
        <div style={{ borderTop: '1px solid var(--rule)' }}>
          {ITEMS.map((item, i) => <Row key={item.n} item={item} delay={i * 40} />)}
        </div>
      </div>
    </section>
  )
}
