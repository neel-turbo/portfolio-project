// Drawn visuals for the case studies. Simple shapes, animated with CSS.

function Phone({ children, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <span className="phone-notch" />
      <div className="phone-screen">{children}</div>
    </div>
  )
}

function ThreeD() {
  return (
    <div className="vis vis-threed">
      <Phone>
        <div className="shot">
          <span className="shot-obj" />
          <span className="shot-scan" />
        </div>
        <div className="shot-row"><i /><i /><i /><i className="on" /></div>
        <div className="shot-btn">Send to Mac</div>
      </Phone>
      <svg className="beam" viewBox="0 0 120 40" aria-hidden="true"><path d="M2 20h110" /><path d="M104 12l10 8-10 8" /></svg>
      <svg className="cube" viewBox="0 0 200 200" aria-hidden="true">
        <g className="cube-spin">
          <path d="M100 30l60 34v70l-60 34-60-34V64z" />
          <path d="M40 64l60 34 60-34M100 98v70" />
          <path className="mesh" d="M70 47l60 34M130 47L70 81M40 99l60 34 60-34" />
        </g>
      </svg>
    </div>
  )
}

function Agents() {
  const ys = [30, 62, 94, 126, 158, 190]
  return (
    <div className="vis vis-agents">
      <svg viewBox="0 0 360 220" aria-hidden="true">
        {ys.map((y, i) => (
          <g key={y}>
            <path className="wire" d={`M70 110 C120 110 130 ${y} 175 ${y}`} style={{ animationDelay: `${i * 0.15}s` }} />
            <path className="wire" d={`M195 ${y} C240 ${y} 250 110 290 110`} style={{ animationDelay: `${0.9 + i * 0.15}s` }} />
            <rect className="spec" x="165" y={y - 9} width="40" height="18" rx="9" style={{ animationDelay: `${0.4 + i * 0.15}s` }} />
          </g>
        ))}
        <rect className="sup" x="14" y="94" width="66" height="32" rx="16" />
        <text x="47" y="114" textAnchor="middle">Supervisor</text>
        <rect className="rev" x="282" y="94" width="66" height="32" rx="16" />
        <text x="315" y="114" textAnchor="middle" className="dark">Review</text>
      </svg>
      <div className="cite">Answer with sources: <b>p. 214</b> <b>p. 1,903</b></div>
    </div>
  )
}

function Voice() {
  return (
    <div className="vis vis-voice">
      <div className="bubble in">Hi, my order hasn&apos;t arrived yet.</div>
      <div className="wave" aria-hidden="true">{Array.from({ length: 32 }).map((_, i) => <i key={i} style={{ animationDelay: `${(i % 8) * 0.11}s` }} />)}</div>
      <div className="bubble out">Sorry about that. I can see it left the warehouse yesterday…</div>
      <div className="tags"><span>Need: delivery status</span><span>Mood: frustrated</span><span>Follow-up: call back</span></div>
    </div>
  )
}

function Client() {
  return (
    <div className="vis vis-client">
      <Phone className="p1">
        <div className="ui-pass"><b>BOM</b><span className="plane" /><b>DEL</b></div>
        <div className="ui-lines"><i /><i /><i className="s" /></div>
        <div className="ui-qr" />
      </Phone>
      <Phone className="p2">
        <div className="ui-bal"><small>Balance</small><b>₹ 48,250</b></div>
        <div className="ui-bars">{[40, 70, 55, 90, 65, 80].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
        <div className="ui-lines"><i /><i className="s" /></div>
      </Phone>
      <Phone className="p3">
        <div className="ui-scan"><span className="ui-qr big" /><span className="ui-laser" /></div>
        <div className="ui-ok">Ticket valid</div>
      </Phone>
    </div>
  )
}

export default function Visual({ kind }) {
  if (kind === 'threed') return <ThreeD />
  if (kind === 'agents') return <Agents />
  if (kind === 'voice') return <Voice />
  return <Client />
}
