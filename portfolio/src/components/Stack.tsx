import { useScrollReveal } from '../hooks/useScrollReveal'

const GROUPS = [
  { label:'Languages', items:[
    { n:'C++17 / C++20',   d:'Templates · constexpr · concepts · ranges' },
    { n:'Rust',            d:'Systems · PyO3 bindings · rewind-ai engine' },
    { n:'Python',          d:'AI tooling · agent SDK · scripting' },
    { n:'Java',            d:'OOP · used in SERVEDESK project' },
    { n:'TypeScript / JS', d:'Relay · tooling · Vanilla JS apps' },
  ]},
  { label:'Compiler & Systems', items:[
    { n:'LLVM',    d:'Compiler infrastructure · reading source' },
    { n:'Clang',   d:'C++ frontend · AST · diagnostics' },
    { n:'ClangIR', d:'High-level MLIR-based IR · PR in progress' },
    { n:'MLIR',    d:'Multi-level IR framework · exploring' },
    { n:'GDB',     d:'Debugging · memory inspection' },
  ]},
  { label:'Platform & Build', items:[
    { n:'Linux',   d:'Primary development environment' },
    { n:'Git',     d:'Version control · patch workflows' },
    { n:'CMake',   d:'Used with LLVM and C++ projects' },
    { n:'Cargo',   d:'Rust build toolchain' },
    { n:'Maturin', d:'Mixed Rust / Python builds · PyO3' },
  ]},
  { label:'CS Foundations', items:[
    { n:'Data Structures & Algorithms', d:'Core CS fundamentals' },
    { n:'Operating Systems',            d:'Process · memory · file systems' },
    { n:'Compiler Theory',              d:'Parsing · IR · optimisation' },
    { n:'Computer Architecture',        d:'ISA · cache · pipeline' },
    { n:'Systems Design',               d:'Architecture · tradeoffs' },
  ]},
]

function Cell({ g, i }: { g: typeof GROUPS[0]; i: number }) {
  const { ref, visible } = useScrollReveal('-20px')
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}
      className={`stack-cell rv d${i + 1}${visible ? ' in' : ''}`}>
      <div className="ty-label" style={{ color: 'var(--olive)', marginBottom: '1.5rem' }}>{g.label}</div>
      {g.items.map((item, ii) => (
        <div key={item.n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', padding: '0.55rem 0', borderBottom: ii < g.items.length - 1 ? '1px solid var(--rule)' : 'none' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', fontWeight: 300, color: 'var(--t1)', flexShrink: 0 }}>{item.n}</span>
          <span className="ty-cap">{item.d}</span>
        </div>
      ))}
    </div>
  )
}

export default function Stack() {
  const { ref, visible } = useScrollReveal()
  return (
    <section id="stack" style={{ padding: 'var(--gap) 0', background: 'var(--cream-d)', borderTop: '1px solid var(--rule)' }}>
      <div className="wrap">
        <div ref={ref as React.RefObject<HTMLDivElement>}
          className={`sec-head rv${visible ? ' in' : ''}`}>
          <div>
            <div className="ty-label" style={{ marginBottom: '1.25rem' }}>Technical Stack</div>
            <h2 className="ty-h2">Tools &amp; technologies</h2>
          </div>
          <p className="ty-body" style={{ maxWidth: '440px', paddingTop: '0.5rem' }}>
            A technical inventory drawn from actual project evidence. No proficiency bars, no percentages.
          </p>
        </div>
        <div className="stack-grid">
          {GROUPS.map((g, i) => <Cell key={g.label} g={g} i={i} />)}
        </div>
      </div>
    </section>
  )
}
