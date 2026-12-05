import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile, experience, featured, more, stack, notes } from '../data'

/* ---------------- Terminal ---------------- */
const jokes = [
  'Why do React Native devs love coffee? Because every build needs a fresh brew… and a pod install.',
  'I told my LLM a joke about recursion. It told me a joke about recursion.',
  'There are two hard things in mobile: cache invalidation, naming things, and Xcode signing.',
  '"It works on my emulator" is not a release note.',
  'My agent asked for more context. Same, buddy. Same.',
]
const help = [
  ['about', 'who I am'],
  ['skills', 'tech I work with'],
  ['experience', 'where I have worked'],
  ['projects', 'things I built'],
  ['contact', 'how to reach me'],
  ['joke', 'a developer joke'],
  ['sudo hire neel', 'try it'],
  ['clear', 'clear the screen'],
]

function run(cmd) {
  const c = cmd.trim().toLowerCase()
  if (!c) return []
  if (c === 'help' || c === 'ls') return ['Available commands:', ...help.map(([a, b]) => `  ${a.padEnd(16)} ${b}`)]
  if (c === 'about' || c === 'whoami' || c === 'cat about.txt') return [`${profile.name}, ${profile.title}`, profile.location, '', profile.intro, profile.recent]
  if (c === 'skills') return stack.map((g) => `▸ ${g.group}: ${g.items.split(', ').slice(0, 6).join(', ')}, …`)
  if (c === 'experience' || c === 'exp') return experience.map((e) => `▸ ${e.period.padEnd(22)} ${e.role} @ ${e.company}`)
  if (c === 'projects') return [...featured.map((p) => `▸ ${p.title}`), ...more.map((p) => `▸ ${p.title}`)]
  if (c === 'contact') return [`email     ${profile.email}`, `phone     ${profile.phone}`, 'linkedin  linkedin.com/in/neel-bhandari-a2495115a', 'github    github.com/neel-turbo']
  if (c === 'joke') return [jokes[Math.floor(Math.random() * jokes.length)]]
  if (c.startsWith('sudo hire')) return ['[sudo] password for recruiter: ********', '✔ Access granted.', `→ Write to ${profile.email} and let’s talk.`]
  if (c === 'sudo') return ['Nice try. Usage: sudo hire neel']
  if (c === 'date') return [new Date().toString()]
  if (c === 'pod install') return ['Analyzing dependencies…', 'Installing 147 pods… (just kidding, this is a website)']
  if (c === 'npx react-native doctor') return ['✓ Node.js', '✓ Watchman', '✓ Xcode', '✓ Android SDK', 'All good. Ship it.']
  if (c === 'exit') return ['There is no escape. Try "contact" instead.']
  return [`command not found: ${cmd}. Type "help".`]
}

function Terminal() {
  const [lines, setLines] = useState([
    { t: 'out', v: 'neel@portfolio — zsh' },
    { t: 'out', v: 'Type "help" to see commands. Try "sudo hire neel".' },
  ])
  const [val, setVal] = useState('')
  const [hist, setHist] = useState([])
  const [hi, setHi] = useState(-1)
  const body = useRef(null)
  const input = useRef(null)

  useEffect(() => { body.current && (body.current.scrollTop = body.current.scrollHeight) }, [lines])

  const submit = (cmd) => {
    if (cmd.trim().toLowerCase() === 'clear') { setLines([]); setVal(''); return }
    const out = run(cmd)
    setLines((l) => [...l, { t: 'in', v: cmd }, ...out.map((v) => ({ t: 'out', v }))])
    if (cmd.trim()) setHist((h) => [cmd, ...h])
    setHi(-1)
    setVal('')
  }
  const onKey = (e) => {
    if (e.key === 'Enter') submit(val)
    else if (e.key === 'ArrowUp') { e.preventDefault(); const n = Math.min(hi + 1, hist.length - 1); if (hist[n]) { setHi(n); setVal(hist[n]) } }
    else if (e.key === 'ArrowDown') { e.preventDefault(); const n = hi - 1; setHi(n); setVal(n >= 0 ? hist[n] : '') }
    else if (e.key === 'Tab') {
      e.preventDefault()
      const m = help.map((h) => h[0]).find((h) => h.startsWith(val.toLowerCase()) && val)
      if (m) setVal(m)
    }
  }

  return (
    <div className="term" onClick={() => input.current?.focus({ preventScroll: true })}>
      <div className="term-bar"><i /><i /><i /><span>neel@portfolio: ~</span></div>
      <div className="term-body" ref={body}>
        {lines.map((l, i) => (
          <div key={i} className={`tl-${l.t}`}>{l.t === 'in' && <span className="prompt">➜ ~ </span>}{l.v || ' '}</div>
        ))}
        <div className="term-input">
          <span className="prompt">➜ ~ </span>
          <input ref={input} value={val} onChange={(e) => setVal(e.target.value)} onKeyDown={onKey} aria-label="Terminal input" spellCheck="false" autoCapitalize="off" autoComplete="off" />
        </div>
      </div>
      <div className="term-quick">
        {['help', 'about', 'projects', 'joke', 'sudo hire neel'].map((q) => <button key={q} onClick={(e) => { e.stopPropagation(); submit(q) }}>{q}</button>)}
      </div>
    </div>
  )
}

/* ---------------- Bridge vs JSI ---------------- */
function BridgeVsJSI() {
  const root = useRef(null)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState({ old: 0, neu: 0 })

  const go = () => {
    if (running) return
    setRunning(true)
    setDone({ old: 0, neu: 0 })
    const q = gsap.utils.selector(root)
    const tl = gsap.timeline({ onComplete: () => setRunning(false) })
    const N = 6
    for (let i = 0; i < N; i++) {
      // old architecture: serialize → queue → async hop → deserialize
      tl.fromTo(q(`.lane-old .pkt-${i}`), { left: '4%', opacity: 1, scale: 1 }, {
        keyframes: [
          { left: '30%', duration: 0.35, ease: 'power1.in' },
          { scale: 0.7, duration: 0.25 },
          { left: '62%', duration: 0.6, ease: 'none' },
          { scale: 1, duration: 0.25 },
          { left: '92%', duration: 0.35 },
        ],
        onComplete: () => setDone((d) => ({ ...d, old: d.old + 1 })),
      }, i * 0.45)
      // new architecture: direct JSI call
      tl.fromTo(q(`.lane-new .pkt-${i}`), { left: '4%', opacity: 1 }, {
        left: '92%', duration: 0.55, ease: 'power2.inOut',
        onComplete: () => setDone((d) => ({ ...d, neu: d.neu + 1 })),
      }, i * 0.18)
    }
  }

  return (
    <div className="arch" ref={root}>
      <div className="arch-head">
        <div>
          <h3>Bridge vs JSI, in one click</h3>
          <p className="muted">React Native&apos;s old bridge serialises every call to JSON and sends it asynchronously. The New Architecture (JSI, TurboModules, Fabric) lets JavaScript hold a reference to a C++ object and call native code directly.</p>
        </div>
        <button className="btn btn-primary" onClick={go} disabled={running}>{running ? 'Sending…' : 'Send 6 calls'}</button>
      </div>
      {[
        { k: 'old', name: 'Old architecture · Bridge', steps: ['JS thread', 'JSON.stringify', 'async bridge queue', 'parse', 'Native'] },
        { k: 'new', name: 'New architecture · JSI', steps: ['JS thread', 'JSI (C++ host object)', 'Native'] },
      ].map((lane) => (
        <div className={`lane lane-${lane.k}`} key={lane.k}>
          <div className="lane-label"><span>{lane.name}</span><span className="lane-count">{lane.k === 'old' ? done.old : done.neu}/6 delivered</span></div>
          <div className="lane-track">
            <div className="lane-steps">{lane.steps.map((s) => <span key={s}>{s}</span>)}</div>
            {Array.from({ length: 6 }).map((_, i) => <span key={i} className={`pkt pkt-${i}`} />)}
          </div>
        </div>
      ))}
      <p className="small muted">Illustration only: timings are exaggerated to show the difference in flow, not measured.</p>
    </div>
  )
}

/* ---------------- Agent pipeline ---------------- */
const questions = [
  'Old or new tax regime for a ₹15L salary?',
  'How much can I claim under 80C?',
  'Is an ELSS fund taxed on redemption?',
]
function AgentPipeline() {
  const root = useRef(null)
  const [q, setQ] = useState(questions[0])
  const [stage, setStage] = useState(-1)
  const stages = ['Supervisor splits the question', '6 specialists work in parallel', 'Retrieve from 2,600 PDF pages', 'Supervisor reviews answers', 'Answer with page citations']

  const go = () => {
    const sel = gsap.utils.selector(root)
    gsap.killTweensOf(sel('.ag-node, .ag-wire'))
    const tl = gsap.timeline()
    setStage(0)
    tl.fromTo(sel('.ag-sup'), { scale: 0.8 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' })
      .fromTo(sel('.ag-wire'), { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05, onStart: () => setStage(1) })
      .fromTo(sel('.ag-spec'), { scale: 0.4, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'back.out(3)' }, '<0.2')
      .to(sel('.ag-spec'), { y: -6, yoyo: true, repeat: 3, duration: 0.18, stagger: 0.04, onStart: () => setStage(2) })
      .fromTo(sel('.ag-db'), { scale: 0.9 }, { scale: 1.08, yoyo: true, repeat: 1, duration: 0.3 }, '<')
      .fromTo(sel('.ag-rev'), { scale: 0.7, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(3)', onStart: () => setStage(3) })
      .fromTo(sel('.ag-out'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, onStart: () => setStage(4) })
  }

  return (
    <div className="agents" ref={root}>
      <div className="arch-head">
        <div>
          <h3>How my multi-agent finance assistant answers</h3>
          <p className="muted">Pick a question and run it through the graph. This is an animated walkthrough of the architecture, not the live app.</p>
        </div>
      </div>
      <div className="ag-q">
        {questions.map((x) => <button key={x} className={`filter ${q === x ? 'on' : ''}`} onClick={() => setQ(x)}>{x}</button>)}
      </div>
      <div className="ag-board">
        <svg viewBox="0 0 600 260" preserveAspectRatio="none" className="ag-svg" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i}>
              <path className="ag-wire" vectorEffect="non-scaling-stroke" d={`M60 130 C200 130 180 ${30 + i * 40} 282 ${30 + i * 40}`} />
              <path className="ag-wire" vectorEffect="non-scaling-stroke" d={`M282 ${30 + i * 40} C400 ${30 + i * 40} 380 130 492 130`} />
            </g>
          ))}
        </svg>
        <div className="ag-node ag-sup" style={{ left: '4%', top: '50%' }}>Supervisor</div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="ag-node ag-spec" style={{ left: '47%', top: `${((30 + i * 40) / 260) * 100}%` }}>Specialist {i + 1}</div>
        ))}
        <div className="ag-node ag-db" style={{ left: '47%', top: '104%' }}>ChromaDB · 2,600 pages</div>
        <div className="ag-node ag-rev" style={{ left: '82%', top: '50%' }}>Review</div>
      </div>
      <div className="ag-foot">
        <button className="btn btn-primary" onClick={go}>Run: “{q}”</button>
        <ol className="ag-stages">{stages.map((s, i) => <li key={s} className={i <= stage ? 'on' : ''}>{s}</li>)}</ol>
      </div>
      <div className="ag-out" style={{ opacity: 0 }}>
        <strong>Answer ready</strong> · each claim links back to the PDF page it came from. Runs on Gemini, Claude, GPT or Ollama, with fallback.
      </div>
    </div>
  )
}

/* ---------------- Tips ---------------- */
function Tips() {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % notes.length), 5200)
    return () => clearInterval(id)
  }, [])
  useLayoutEffect(() => {
    if (ref.current) gsap.fromTo(ref.current.children, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'expo.out' })
  }, [i])
  const tip = notes[i]
  return (
    <aside className="tips">
      <div className="tips-top"><span>Field note {i + 1} of {notes.length}</span>
        <span className="tips-nav">
          <button onClick={() => setI((i - 1 + notes.length) % notes.length)} aria-label="Previous tip">‹</button>
          <button onClick={() => setI((i + 1) % notes.length)} aria-label="Next tip">›</button>
        </span>
      </div>
      <div ref={ref} key={i}>
        <h4>{tip.t}</h4>
        <p>{tip.d}</p>
      </div>
      <div className="tips-bar"><span key={i} /></div>
    </aside>
  )
}

/* ---------------- Section ---------------- */
const tabs = [
  { id: 'term', label: 'Terminal', el: <Terminal /> },
  { id: 'arch', label: 'Bridge vs JSI', el: <BridgeVsJSI /> },
  { id: 'agents', label: 'Agent graph', el: <AgentPipeline /> },
]

export default function DevLab() {
  const [tab, setTab] = useState('term')
  const panel = useRef(null)
  useLayoutEffect(() => {
    if (panel.current) gsap.fromTo(panel.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out' })
  }, [tab])
  return (
    <section className="lab band" id="lab">
      <div className="wrap">
        <div className="sec-head" data-build="left">
          <h2 className="h2">Lab</h2>
          <p className="sec-sub">Three small things to play with: a terminal, how React Native talks to native code, and how my finance agents answer a question.</p>
        </div>
        <div className="lab-grid" data-build="right">
          <div className="lab-main">
            <div className="lab-tabs" role="tablist">
              {tabs.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={`lab-tab ${tab === t.id ? 'on' : ''}`} onClick={() => setTab(t.id)}>{t.label}</button>)}
            </div>
            <div className="lab-panel" ref={panel} role="tabpanel">{tabs.find((t) => t.id === tab).el}</div>
          </div>
          <Tips />
        </div>
      </div>
    </section>
  )
}
