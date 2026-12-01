import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

/* ── Project data — from verified research ──────────────────────────────────── */
const PROJECTS = [
  {
    id: 'rewind-ai',
    n: '01',
    name: 'rewind-ai',
    tagline: 'Time-travel debugger for AI agents',
    status: 'active',
    statusColor: 'var(--olive)',
    year: '2026',
    stack: ['Rust', 'Python', 'PyO3', 'SQLite WAL', 'CLI'],
    summary: 'rewind-ai solves a painful problem in AI agent development: when an agent fails mid-run, you normally have to replay every prior step from scratch. rewind-ai records each LLM response and tool result to a SQLite WAL, so you can fork at any step, inject a corrected response, and continue from there — without burning API credits.',
    what: 'A Rust engine exposed to Python via PyO3 handles WAL writes, step hashing, and replay interception at sub-millisecond latency. The Python SDK wraps agent calls with @trace and @tool decorators. The CLI provides list, inspect, and replay --fork-step N commands with a local JSON Lines audit log.',
    honest: 'Latency figures are regression-test ceilings measured with a mock provider — not production guarantees. Measure on target hardware.',
    repo: 'https://github.com/zayeralam/rewind-ai',
    color: '#7D9A3C',
    bgColor: 'rgba(125,154,60,0.07)',
  },
  {
    id: 'fromzero',
    n: '02',
    name: 'FromZero',
    tagline: 'Build-your-own-X tutorial explorer',
    status: 'complete',
    statusColor: 'var(--t2)',
    year: '2026',
    stack: ['Vanilla JS', 'HTML', 'GitHub Pages', 'CI'],
    summary: 'A zero-dependency browser application that fetches and indexes the build-your-own-x README at runtime. Provides category navigation, language filtering, full-text search, alphabetical sorting, and progressive rendering — deployed to GitHub Pages via CI on every push.',
    what: 'Keyboard shortcuts (/ to search, Escape to clear), screen reader status announcements, loading and error states. Live README retrieval with fallback branch. Zero runtime dependencies.',
    honest: 'Language detection is heuristic. Network connectivity is required at runtime for README fetch.',
    repo: 'https://github.com/zayeralam/FromZero',
    color: '#4A6B8A',
    bgColor: 'rgba(74,107,138,0.07)',
  },
  {
    id: 'afterstate',
    n: '03',
    name: 'AFTERSTATE',
    tagline: 'Local-first commitment accountability system',
    status: 'prototype',
    statusColor: 'var(--t3)',
    year: '2026',
    stack: ['Node.js', 'No dependencies', 'JSON', 'CI'],
    summary: 'A local-first dashboard for recording commitments, tracking status, and surfacing work that may need attention. Combines a commitment ledger, transparent rule-based risk scores, a recovery queue, and an activity trail.',
    what: 'Pure Node.js HTTP server — no third-party runtime dependencies. JSON file persistence with configurable path. Integration tests using Node\'s built-in runner. Binds to loopback by default.',
    honest: 'Single-user local prototype. No authentication, TLS, or multi-user guarantees. Risk scores are heuristics, not predictions.',
    repo: 'https://github.com/zayeralam/AFTERSTATE',
    color: '#8A6A4A',
    bgColor: 'rgba(138,106,74,0.07)',
  },
  {
    id: 'relay',
    n: '04',
    name: 'Relay',
    tagline: 'Visual workflow automation platform',
    status: 'early stage',
    statusColor: 'var(--t4)',
    year: '2026',
    stack: ['TypeScript', 'pnpm', 'Vite', 'Open Source'],
    summary: 'An early-stage open-source project exploring DAG-based visual workflow automation with a graph canvas editor, modular integrations, and optional AI capabilities. The long-term vision is a self-hostable, developer-friendly automation platform.',
    what: 'Basic graph canvas and TypeScript API are on development branches as prototypes. Graph validation and ordering work. Most features listed in the README are roadmap items, not yet implemented.',
    honest: 'Persistence, authentication, integrations, sandboxed execution, and AI nodes are not implemented. This is an experimental prototype.',
    repo: 'https://github.com/zayeralam/Relay',
    color: '#6A5A8A',
    bgColor: 'rgba(106,90,138,0.07)',
  },
]

/* ── Visualization components ───────────────────────────────────────────────── */
function RewindViz() {
  const steps = [
    { label: 'Init agent context',   st: 'done', note: 'recorded'    },
    { label: 'Tool call: search',    st: 'done', note: 'recorded'    },
    { label: 'LLM step 0 — sources', st: 'done', note: 'WAL hit'     },
    { label: 'LLM step 1 — notes',   st: 'done', note: 'WAL hit'     },
    { label: 'LLM step 2 — summary', st: 'fail', note: 'invalid JSON'},
    { label: '← fork + override',    st: 'fork', note: 'live call'   },
    { label: 'Result recovered',     st: 'ok',   note: 'exit 0'      },
  ]
  const dot: Record<string, string> = {
    done:'rgba(125,154,60,0.3)', fail:'rgba(180,60,60,0.5)', fork:'var(--olive)', ok:'var(--olive)',
  }
  const txt: Record<string, string> = {
    done:'var(--t3)', fail:'#C06060', fork:'var(--t1)', ok:'var(--t1)',
  }
  return (
    <div style={{ padding: '1.5rem', background: 'var(--cream-d)', border: '1px solid var(--rule)', width: '100%' }}>
      <div className="ty-label" style={{ marginBottom: '1.25rem' }}>Execution trace · rewind-ai demo</div>
      {steps.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '12px', flexShrink: 0 }}>
            <div style={{ width: '9px', height: '9px', flexShrink: 0, borderRadius: s.st === 'fork' ? '0' : '50%', background: dot[s.st], transform: s.st === 'fork' ? 'rotate(45deg)' : 'none' }} />
            {i < steps.length - 1 && <div style={{ width: '1px', flexGrow: 1, minHeight: '18px', background: 'var(--rule)' }} />}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', paddingBottom: '1px' }}>
            <span style={{ fontFamily: 'var(--mono)', fontSize: '0.6875rem', color: txt[s.st], lineHeight: 1 }}>{s.label}</span>
            <span className="ty-label" style={{ color: s.st === 'fail' ? 'rgba(180,60,60,0.6)' : 'var(--t4)' }}>{s.note}</span>
          </div>
        </div>
      ))}
      <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--rule)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1.5rem' }}>
        {[['Rust engine','PyO3 · WAL · hash'],['Python SDK','@trace · @tool · wrap_llm'],['SQLite WAL','async append · run store'],['CLI','list · inspect · replay --fork']].map(([k,v])=>(
          <div key={k} style={{ display:'flex', flexDirection:'column', gap:'0.1rem' }}>
            <span className="ty-label" style={{ color:'var(--olive)' }}>{k}</span>
            <span className="ty-cap">{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function FromZeroViz() {
  return (
    <div style={{ padding: '1.5rem', background: 'var(--cream-d)', border: '1px solid var(--rule)', width: '100%' }}>
      <div className="ty-label" style={{ marginBottom: '1.25rem' }}>FromZero · runtime data flow</div>
      {[
        { n:'Remote README', d:'fetched at runtime · fallback branch', i:'01' },
        { n:'Parser',        d:'heading heuristics · language detect', i:'02' },
        { n:'Category index',d:'filter · search · alpha sort',         i:'03' },
        { n:'Progressive UI',d:'keyboard shortcuts · a11y announces',  i:'04' },
        { n:'CI Deploy',     d:'GitHub Pages · on push to main',       i:'05' },
      ].map((r, i, arr) => (
        <div key={r.n} style={{ display:'flex', alignItems:'center', gap:'1rem', padding:'0.65rem 0', borderBottom: i < arr.length-1 ? '1px solid var(--rule)' : 'none' }}>
          <span className="ty-label" style={{ color:'var(--t4)', flexShrink:0, minWidth:'1.5rem' }}>{r.i}</span>
          <span style={{ fontFamily:'var(--mono)', fontSize:'0.6875rem', color:'var(--t2)', flex:1 }}>{r.n}</span>
          <span className="ty-cap">{r.d}</span>
        </div>
      ))}
    </div>
  )
}

function AfterStateViz() {
  return (
    <div style={{ border:'1px solid var(--rule)', overflow:'hidden', width:'100%' }}>
      <div style={{ background:'var(--cream-d)', padding:'0.875rem 1.25rem', borderBottom:'1px solid var(--rule)' }}>
        <span className="ty-label">AFTERSTATE · module map</span>
      </div>
      {[
        { n:'Commitment Ledger', d:'create · edit · delete · status' },
        { n:'Risk Heuristics',   d:'rule-based · score 0–100 · transparent' },
        { n:'Recovery Queue',    d:'elevated-score records surfaced' },
        { n:'Activity Trail',    d:'recent record actions' },
        { n:'JSON Export',       d:'records + events · local file' },
        { n:'Local Persistence', d:'JSON file · configurable path' },
      ].map((m, i, arr) => (
        <div key={m.n} style={{ display:'grid', gridTemplateColumns:'1fr auto', alignItems:'center', padding:'0.65rem 1.25rem', background: i%2===0 ? 'var(--cream)' : 'var(--cream-d)', borderBottom: i<arr.length-1?'1px solid var(--rule)':'none' }}>
          <span style={{ fontFamily:'var(--mono)', fontSize:'0.6875rem', color:'var(--t2)' }}>{m.n}</span>
          <span className="ty-cap">{m.d}</span>
        </div>
      ))}
    </div>
  )
}

function RelayViz() {
  const nodes = [
    { id:'trigger',x:8, y:38,label:'Trigger',a:true },
    { id:'a',      x:35,y:18,label:'Step A', a:false},
    { id:'b',      x:35,y:62,label:'Step B', a:false},
    { id:'merge',  x:62,y:40,label:'Merge',  a:false},
    { id:'out',    x:88,y:40,label:'Output', a:true },
  ]
  const edges=[['trigger','a'],['trigger','b'],['a','merge'],['b','merge'],['merge','out']]
  const get=(id:string)=>nodes.find(n=>n.id===id)!
  return (
    <div style={{ padding:'1.5rem', background:'var(--cream-d)', border:'1px solid var(--rule)', width:'100%' }}>
      <div className="ty-label" style={{ marginBottom:'1rem' }}>Relay · workflow DAG concept · prototype</div>
      <svg viewBox="0 0 100 80" style={{ width:'100%', height:'110px' }} aria-hidden="true">
        {edges.map(([f,t],i)=>{const a=get(f),b=get(t);return<line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="rgba(26,22,18,.2)" strokeWidth="0.6" strokeDasharray={t==='out'?'1.5 1.5':undefined}/>})}
        {nodes.map(n=><g key={n.id}><rect x={n.x-6.5} y={n.y-4.5} width="13" height="9" fill="var(--cream)" stroke={n.a?'var(--olive)':'rgba(26,22,18,.2)'} strokeWidth="0.6"/><text x={n.x} y={n.y+1.8} textAnchor="middle" fontSize="3.2" fill={n.a?'var(--olive)':'var(--t3)'} fontFamily="'JetBrains Mono',monospace">{n.label}</text></g>)}
      </svg>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.5rem 2rem', marginTop:'0.5rem', paddingTop:'0.75rem', borderTop:'1px solid var(--rule)' }}>
        {[['Graph canvas','prototype · dev branches'],['TypeScript API','prototype'],['Persistence','not implemented'],['Auth / vault','not implemented']].map(([k,v])=>(
          <div key={k} style={{ display:'flex', gap:'0.4rem', alignItems:'baseline' }}>
            <span style={{ fontFamily:'var(--mono)', fontSize:'0.6875rem', color:'var(--t2)', flexShrink:0 }}>{k}</span>
            <span className="ty-cap">{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const VIZMAP: Record<string, React.ReactElement> = {
  'rewind-ai':   <RewindViz />,
  'fromzero':    <FromZeroViz />,
  'afterstate':  <AfterStateViz />,
  'relay':       <RelayViz />,
}

/* ── Project card — large interactive tile ──────────────────────────────────── */
function ProjectCard({ p, i }: { p: typeof PROJECTS[0]; i: number }) {
  const [expanded, setExpanded] = useState(false)
  const { ref, visible } = useScrollReveal('-40px')
  const isFlipped = i % 2 === 1

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}
      className={`rv d${(i % 3) + 1}${visible ? ' in' : ''}`}
      style={{ gridColumn: i === 0 ? '1 / -1' : 'auto' }}>

      {/* Main card */}
      <div style={{
        background: 'var(--cream)',
        border: '1px solid var(--rule)',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s var(--ease-out)',
      }}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 8px 40px rgba(26,22,18,.08)')}
        onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
      >
        {/* Card header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isFlipped ? '1fr 1fr' : '1fr 1fr',
          gap: 0,
          minHeight: i === 0 ? '480px' : '360px',
        }} className="proj-inner">

          {/* Text side */}
          <div style={{ padding: '2.75rem', order: isFlipped ? 2 : 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRight: isFlipped ? 'none' : '1px solid var(--rule)', borderLeft: isFlipped ? '1px solid var(--rule)' : 'none' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <span className="ty-label">{p.n}</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--rule)' }} />
                <span className="badge" style={{ color: p.statusColor, borderColor: p.statusColor === 'var(--olive)' ? 'rgba(125,154,60,.3)' : 'var(--rule)' }}>
                  {p.status}
                </span>
              </div>

              <h3 className="ty-h3" style={{ color: 'var(--t1)', marginBottom: '0.5rem' }}>{p.name}</h3>
              <p className="ty-cap" style={{ marginBottom: '1.75rem' }}>{p.tagline}</p>

              <p className="ty-body" style={{ marginBottom: '1.5rem' }}>{p.summary}</p>

              {/* Stack */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                {p.stack.map(t => <span key={t} className="ty-label" style={{ color: 'var(--t4)' }}>{t}</span>)}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="lk">
                <GhIcon /> {p.repo.replace('https://github.com/', 'github/')} <ExtIcon />
              </a>
              <button onClick={() => setExpanded(e => !e)}
                style={{
                  fontFamily: 'var(--mono)', fontSize: '0.625rem', letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: 'var(--t3)',
                  background: 'none', border: '1px solid var(--rule)',
                  padding: '0.4rem 0.75rem', cursor: 'pointer', transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--t2)'; e.currentTarget.style.color = 'var(--t1)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--rule)'; e.currentTarget.style.color = 'var(--t3)' }}
              >
                {expanded ? 'Less' : 'Details'}
              </button>
            </div>
          </div>

          {/* Viz side */}
          <div style={{ padding: '2.75rem', order: isFlipped ? 1 : 2, display: 'flex', alignItems: 'center', background: 'var(--cream-d)' }}>
            {VIZMAP[p.id]}
          </div>
        </div>

        {/* Expanded detail */}
        <div style={{
          maxHeight: expanded ? '400px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.5s var(--ease-out)',
          borderTop: expanded ? '1px solid var(--rule)' : 'none',
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', background: 'var(--cream-dd)' }}>
            <div style={{ padding: '2rem 2.75rem', borderRight: '1px solid var(--rule)' }}>
              <div className="ty-label" style={{ color: 'var(--olive)', marginBottom: '0.6rem' }}>What was built</div>
              <p className="ty-body">{p.what}</p>
            </div>
            <div style={{ padding: '2rem 2.75rem' }}>
              <div className="ty-label" style={{ color: 'var(--t4)', marginBottom: '0.6rem' }}>Honest note</div>
              <p className="ty-body" style={{ color: 'var(--t3)' }}>{p.honest}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const { ref, visible } = useScrollReveal()
  return (
    <section id="work" style={{ padding: 'var(--gap) 0', borderTop: '1px solid var(--rule)' }}>
      <div className="wrap">
        <div ref={ref as React.RefObject<HTMLDivElement>}
          className={`sec-head rv${visible ? ' in' : ''}`}>
          <div>
            <div className="ty-label" style={{ marginBottom: '1.25rem' }}>Selected Work</div>
            <h2 className="ty-h2">Things I've built</h2>
          </div>
          <p className="ty-body" style={{ maxWidth: '480px', paddingTop: '0.5rem' }}>
            Selected from actual repositories. Some complete, some early-stage — each presented honestly for what it is.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .proj-inner{grid-template-columns:1fr!important;min-height:auto!important}
          .proj-inner>div:first-child,.proj-inner>div:last-child{border:none!important}
        }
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
