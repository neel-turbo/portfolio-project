import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { practice, profile } from '../data'

export default function Practice() {
  const root = useRef(null)
  const [cur, setCur] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.pr-block').forEach((b, i) => {
        ScrollTrigger.create({ trigger: b, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setCur(i) })
        // lead sentence lights up word by word while you read it
        gsap.fromTo(b.querySelectorAll('.pr-lead .wd'), { opacity: 0.18 }, {
          opacity: 1, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: b.querySelector('.pr-lead'), start: 'top 85%', end: 'bottom 50%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const jump = (i) => document.getElementById(`pr-${practice[i].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section className="practice" id="about" ref={root}>
      <div className="wrap pr-grid">
        <aside className="pr-side">
          <h2 className="h2" data-build="left">Two crafts, one engineer</h2>
          <p className="pr-note">Mobile is what I have shipped for six years. AI is what I have been building on top of it.</p>
          <div className="pr-switch" role="tablist" aria-label="Areas">
            {practice.map((p, i) => (
              <button key={p.id} role="tab" aria-selected={cur === i} className={cur === i ? 'on' : ''} onClick={() => jump(i)}>{p.name}</button>
            ))}
          </div>
          <p className="pr-edu">{profile.education}</p>
        </aside>
        <div className="pr-main">
          {practice.map((p) => (
            <article className="pr-block" id={`pr-${p.id}`} key={p.id}>
              <h3 className="pr-name">{p.name}</h3>
              <p className="pr-lead">{p.lead.split(' ').map((w, i) => <span className="wd" key={i}>{w} </span>)}</p>
              <p className="pr-body">{p.body}</p>
              <ul className="pr-proof" data-build-each="">
                {p.proof.map((x) => (
                  <li key={x.t}><strong>{x.k}</strong><span>{x.t}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
