import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { featured, more, profile } from '../data'
import Visual from './Visuals'

export default function Work() {
  const root = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray('.wk-panel')
      const mm = gsap.matchMedia()
      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        // each panel sinks back as the next one slides over it
        panels.forEach((p, i) => {
          if (i === panels.length - 1) return
          gsap.to(p.querySelector('.wk-card'), {
            scale: 0.92, opacity: 0.35, ease: 'none',
            scrollTrigger: { trigger: panels[i + 1], start: 'top bottom', end: 'top 120px', scrub: true },
          })
        })
      })
      panels.forEach((p) => {
        gsap.from(p.querySelectorAll('.wk-built li'), { x: -16, opacity: 0, duration: 0.7, stagger: 0.06, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 65%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="work" id="work" ref={root}>
      <div className="wrap">
        <div className="sec-head" data-build="left">
          <h2 className="h2">Selected work</h2>
          <p className="sec-sub">Three things I built on my own time, and the client apps I shipped. The pictures are drawn illustrations, not screenshots.</p>
        </div>
        <div className="wk-stack">
          {featured.map((f, i) => (
            <div className="wk-panel" key={f.id} style={{ '--i': i }}>
              <article className="wk-card" data-build={i % 2 ? 'left' : 'right'}>
                <div className="wk-text">
                  <p className="wk-kind">{f.kind}</p>
                  <h3 className="wk-title">{f.title}</h3>
                  <p className="wk-line">{f.line}</p>
                  <ul className="wk-built">{f.built.map((b) => <li key={b}>{b}</li>)}</ul>
                  <p className="wk-stack-list">{f.stack.join(', ')}</p>
                  {f.link && <a className="link" href={f.link} target="_blank" rel="noreferrer">{f.linkText}</a>}
                </div>
                <div className="wk-vis"><Visual kind={f.visual} /></div>
              </article>
            </div>
          ))}
        </div>

        <div className="mr">
          <h3 className="h3">More experiments</h3>
          <ul className="mr-list" data-build-each="">
            {more.map((m) => (
              <li className="mr-row" key={m.title}>
                <a href={m.link} target="_blank" rel="noreferrer">
                  <span className="mr-t">{m.title}</span>
                  <span className="mr-w">{m.what}</span>
                  <span className="mr-s">{m.stack}</span>
                  <span className="mr-go" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M9 7h8v8" /></svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mr-all">Everything else is on <a className="link" href={profile.github} target="_blank" rel="noreferrer">github.com/neel-turbo</a></p>
        </div>
      </div>
    </section>
  )
}
