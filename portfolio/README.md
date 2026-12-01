# Mohammed Zayer Alam — Portfolio

Personal engineering portfolio for Mohammed Zayer Alam — CS student at PES Institute of Technology (2025–2029), exploring systems programming, C++, compiler infrastructure, and AI engineering.

**→ https://github.com/zayeralam/alam-s**

---

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript 7 |
| Build tool | Vite 8 |
| Animation | Framer Motion 14 |
| Icons | Lucide React |
| 3D (installed) | Three.js 0.187 |
| Linter | oxlint |
| Fonts | Instrument Serif · Inter · JetBrains Mono |

No Tailwind. No CSS framework. All styling is hand-authored in `src/index.css` using CSS custom properties.

---

## Project structure

```
portfolio/
├── public/
│   ├── photo.jpg              ← profile photo (hero + about sections)
│   ├── photo.svg              ← SVG fallback if photo.jpg is missing
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Nav.tsx            ← scroll-aware nav, mobile drawer
│   │   ├── Hero.tsx           ← editorial hero, photo, magnetic cursor, ticker
│   │   ├── Interests.tsx      ← hover-expand 6-row interest list
│   │   ├── Projects.tsx       ← 4 verified projects, expand/collapse details
│   │   ├── OpenSource.tsx     ← LLVM PR #217326, dark section
│   │   ├── Stack.tsx          ← 4-column tech inventory
│   │   ├── About.tsx          ← photo, metadata table, prose
│   │   ├── Journal.tsx        ← intentional empty state
│   │   ├── Contact.tsx        ← dark editorial close
│   │   └── Footer.tsx
│   ├── hooks/
│   │   └── useScrollReveal.ts ← IntersectionObserver scroll reveal
│   ├── App.tsx
│   ├── index.css              ← full design system (tokens, type scale, layout)
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.app.json
└── tsconfig.json
```

---

## Design system

### Palette

| Token | Value | Usage |
|---|---|---|
| `--cream` | `#F7F4EF` | Base background |
| `--cream-d` | `#F0EDE6` | Lifted surface, card hover |
| `--cream-dd` | `#E8E3D9` | Deepest surface |
| `--t1` | `#1A1612` | Primary text, headings |
| `--t2` | `#4A4540` | Body text |
| `--t3` | `#8A8580` | Secondary / captions |
| `--t4` | `#BCB8B2` | Muted labels |
| `--olive` | `#7D9A3C` | Accent — links on hover, active states |
| `--olive-lt` | `#A8C462` | Lighter olive — dark section accent |
| `--dark` | `#1A1612` | Open Source + Contact section background |
| `--rule` | `rgba(26,22,18,.12)` | Dividers |

No gradients. No glow effects. No dark-on-dark.

### Typography

| Role | Font | Weight |
|---|---|---|
| Display / headings | Instrument Serif | 400 (roman + italic) |
| Body copy | Inter | 300 |
| Labels, captions, code, metadata | JetBrains Mono | 300 |

Classes: `.ty-hero` · `.ty-h1` · `.ty-h2` · `.ty-h3` · `.ty-body-lg` · `.ty-body` · `.ty-label` · `.ty-cap` · `.ty-data`

### Section rhythm

Dark and light sections alternate intentionally to create visual contrast:

```
Hero           → cream (light)
Interests      → cream (light)
Projects       → cream (light)
Open Source    → #1A1612 (dark)
Stack          → cream-d (light, slightly deeper)
About          → cream (light)
Journal        → cream-d (light)
Contact        → #1A1612 (dark)
Footer         → #1A1612 (dark)
```

---

## Sections

### Hero
- Full-bleed editorial layout, two-column grid (text left, photo right)
- Magnetic cursor blob that follows mouse with spring easing
- Scroll-animated entrance (opacity + translateY, staggered per element)
- Animated marquee ticker below the fold (tech keywords)
- Stats row: Projects · Open PR · Stack · Year
- Profile photo at `public/photo.jpg` with gradient overlay annotation
- Scroll cue with pulse animation

### Interests
- Six engineering areas in a hover-expand row layout
- Description text reveals via `max-height` CSS transition on hover
- Tags animate to olive on hover
- Staggered scroll reveal per row

### Projects
Four verified projects, each with:
- Status badge (active / complete / prototype / early stage)
- Summary paragraph
- Technical visualization (execution trace / data flow / module map / DAG diagram)
- Expandable "Details" panel (what was built + honest note)
- Repository link

| # | Project | Visualization |
|---|---|---|
| 01 | rewind-ai | Execution trace with WAL replay steps, architecture grid |
| 02 | FromZero | Runtime data flow — 5-step pipeline |
| 03 | AFTERSTATE | Module map — 6 capabilities |
| 04 | Relay | Workflow DAG diagram + implementation status table |

### Open Source
- Centrepiece: LLVM/ClangIR **PR [#217326](https://github.com/llvm/llvm-project/pull/217326)** — `[CIR][X86] Add support for vfmadd and vfmaddsub builtins`
- Status: **open, needs revision** — presented honestly, not inflated
- Reviewer feedback quoted accurately
- Code block showing the correct location for the fix
- Technical context: what ClangIR is, what vfmadd builtins are, what comes next
- "Also following" links: LLVM Project · ClangIR · LLVM Discourse

### Stack
Four-column inventory grid on a slightly lifted cream background:
- Languages — C++17/20, Rust, Python, Java, TypeScript/JS
- Compiler & Systems — LLVM, Clang, ClangIR, MLIR, GDB
- Platform & Build — Linux, Git, CMake, Cargo, Maturin
- CS Foundations — DSA, OS, Compiler Theory, Computer Architecture, Systems Design

No progress bars. No percentages. No claimed mastery.

### About
- Compact portrait photo
- Metadata table (status, program, institute, location, batch)
- Four paragraphs of authentic prose
- Pull quote with olive left border
- GitHub bio block

### Journal
- Intentional empty state — placeholder grid + "writing in progress" + anticipated topics list
- No fake articles, no fake dates

### Contact
- Large editorial serif headline
- Two tiles: Email · GitHub

---

## Featured projects (verified from repositories)

### [rewind-ai](https://github.com/zayeralam/rewind-ai)
Time-travel debugger and guardrail runtime for Python AI agents.
- **Stack:** Rust · Python · PyO3 · SQLite WAL · CLI
- **Built:** Rust engine via PyO3, WAL writer, step hashing, replay interception. Python SDK with `@trace` / `@tool` decorators. CLI: `list`, `inspect`, `replay --fork-step N`.
- **Status:** Active

### [FromZero](https://github.com/zayeralam/FromZero)
Build-your-own-X tutorial explorer.
- **Stack:** Vanilla JS · HTML · GitHub Pages · CI
- **Built:** Zero runtime dependencies. Runtime README fetch, parser, category index, keyboard shortcuts, CI deploy to GitHub Pages.
- **Status:** Complete

### [AFTERSTATE](https://github.com/zayeralam/AFTERSTATE)
Local-first commitment accountability system.
- **Stack:** Node.js · no third-party dependencies · JSON · CI
- **Built:** HTTP server, commitment ledger, risk heuristics, recovery queue, activity trail, JSON export, local persistence.
- **Status:** Prototype — single-user local only, no auth/TLS

### [Relay](https://github.com/zayeralam/Relay)
Visual workflow automation platform.
- **Stack:** TypeScript · pnpm · Vite
- **Built:** Graph canvas prototype and TypeScript API on dev branches. Graph validation works. Persistence, auth, integrations, sandboxed execution — not implemented.
- **Status:** Early stage — experimental prototype

---

## Open source contribution

**LLVM/ClangIR — PR #217326**
`[CIR][X86] Add support for vfmadd and vfmaddsub builtins`

First attempt at contributing to compiler infrastructure. The PR was submitted with an incorrect approach (not built with `-DCLANG_ENABLE_CIR=ON`). Reviewer provided detailed guidance on the correct location in the CIR X86 builtin lowering pass. Revision in progress.

**Status:** Open pull request — not merged.

---

## Development

**Prerequisites:** Node.js 18+, npm 9+

```bash
# Clone
git clone https://github.com/zayeralam/alam-s.git
cd alam-s/portfolio

# Install
npm install

# Dev server → http://localhost:5173
npm run dev

# Type check + production build → dist/
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

### Profile photo

The hero and about sections load from `public/photo.jpg`. Place your photo there. If the file is missing, `public/photo.svg` is used as a fallback automatically.

---

## Accessibility

- Semantic HTML throughout
- Skip-to-content link (Tab from any page)
- `aria-label` on all icon-only buttons
- `aria-hidden` on all decorative SVGs
- `prefers-reduced-motion` respected — all CSS transitions and JS animations disabled
- Keyboard-navigable nav and interactive elements
- Focus-visible outlines on all interactive elements
- WCAG AA contrast maintained across cream and dark surfaces

---

## Responsive breakpoints

| Breakpoint | Layout changes |
|---|---|
| `< 1200px` | About collapses to single column, stack becomes 2-column |
| `< 1024px` | OSS PR stacks vertically, section heads go single column |
| `< 900px` | Hero photo col hidden, projects stack vertically |
| `< 768px` | Nav collapses to mobile drawer, stack becomes 1-column |
| `< 480px` | Tighter padding |

---

## Identity

Mohammed Zayer Alam  
CS student — PES Institute of Technology, India — 2025–2029  
[github.com/zayeralam](https://github.com/zayeralam) · zayeralam09@gmail.com
