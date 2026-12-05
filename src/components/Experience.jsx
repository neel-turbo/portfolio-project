import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { experience } from '../data'

export default function Experience() {
  const root = useRef(null)
  const [open, setOpen] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.xp-rail i', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 70%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  const toggle = (i) => {
    setOpen((o) => (o === i ? -1 : i))
    setTimeout(() => ScrollTrigger.refresh(), 560)
  }

  return (
    <section className="xp" id="experience" ref={root}>
      <div className="wrap">
        <div className="sec-head" data-build="left">
          <h2 className="h2">Experience</h2>
          <p className="sec-sub">Six years across aviation, banking, ticketing and client platforms. Open a role for the details.</p>
        </div>
        <div className="xp-wrap">
          <span className="xp-rail" aria-hidden="true"><i /></span>
          <ol className="xp-list" data-build-each="">
            {experience.map((e, i) => (
              <li className={`xp-row ${open === i ? 'open' : ''}`} key={e.company}>
                <button className="xp-head" onClick={() => toggle(i)} aria-expanded={open === i}>
                  <span className="xp-period">{e.period}</span>
                  <span className="xp-co">{e.company}</span>
                  <span className="xp-role">{e.role}<em>{e.summary}</em></span>
                  <span className="xp-ic" aria-hidden="true" />
                </button>
                <div className="xp-body">
                  <div>
                    <p className="xp-place">{e.role}, {e.place}</p>
                    <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
