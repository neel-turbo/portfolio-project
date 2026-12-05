import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { stack } from '../data'

export default function Stack() {
  const root = useRef(null)
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
    }, root)
    return () => ctx.revert()
  }, [])

  const hits = term ? stack.reduce((n, s) => n + s.items.split(', ').filter((i) => i.toLowerCase().includes(term)).length, 0) : null

  return (
    <section className="stack" id="stack" ref={root}>
      <div className="wrap">
        <div className="sec-head" data-build="right">
          <h2 className="h2">Tools I use</h2>
          <div className="st-search">
            <label htmlFor="st-q">Check for a tool</label>
            <input id="st-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try Kotlin, MCP, Detox…" autoComplete="off" />
            <p className="st-hint" aria-live="polite">
              {term ? (hits ? `Yes, ${hits} match${hits > 1 ? 'es' : ''}.` : 'Not on my list yet. Ask me about it.') : ' '}
            </p>
          </div>
        </div>
        <dl className="st-list" data-build-each="">
          {stack.map((s) => (
            <div className="st-row" key={s.group}>
              <dt>{s.group}</dt>
              <dd>
                {s.items.split(', ').map((it, i, arr) => {
                  const hit = term && it.toLowerCase().includes(term)
                  return <span key={it} className={hit ? 'hit' : term ? 'dim' : ''}>{it}{i < arr.length - 1 ? ', ' : ''}</span>
                })}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
