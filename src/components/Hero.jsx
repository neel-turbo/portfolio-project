import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import StackCarousel from './HeroScene'
import { profile } from '../data'
import { CREW, addBuild, reduceMotion } from './builder'
import portrait from '../assets/portrait.webp'

const finishIntro = () => {
  if (window.__introDone) return
  window.__introDone = true
  dispatchEvent(new Event('introdone'))
}

export default function Hero() {
  const root = useRef(null)
  const frame = useRef(null)
  const copy = useRef(null)

  useLayoutEffect(() => {
    const q = gsap.utils.selector(root)
    const parts = [q('.h-name')[0], q('.h-photo img')[0], q('.h-title')[0], q('.h-intro')[0], q('.h-actions')[0], q('.h-recent')[0]]
    let tl, skip
    let alive = true
    const ctx = gsap.context(() => {
      if (reduceMotion()) { finishIntro(); return }
      gsap.set(parts, { clipPath: 'inset(0% 100% 100% 0%)' })
      gsap.set(['.h-photo figcaption', '.h-stack-label'], { opacity: 0 })
      gsap.set(frame.current, { '--fo': 0 })
    }, root)
    // measure boxes only after the web font has loaded, so the selection boxes fit the text
    const fonts = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))])
    if (!reduceMotion()) fonts.then(() => alive && ctx.add(() => {
      tl = gsap.timeline({ delay: 0.35, onComplete: finishIntro })
      // seven cursors, each building one piece of the hero
      addBuild(tl, parts[0], CREW[0], { at: 0, from: 'left', drag: 0.8 })                       // Kotlin: name
      addBuild(tl, parts[1], CREW[1], { at: 0.25, from: 'right', drag: 0.85 })                  // Swift: photo
      addBuild(tl, frame.current, CREW[6], { at: 0.9, from: 'right', drag: 0.6, reveal: 'none' }) // MCP: frame
      tl.to(frame.current, { '--fo': 1, duration: 0.5 }, 2.2)
      addBuild(tl, parts[2], CREW[4], { at: 0.6, from: 'bottom', drag: 0.55 })                  // TypeScript: title
      addBuild(tl, parts[3], CREW[2], { at: 0.85, from: 'left', drag: 0.75 })                   // LangGraph: intro
      addBuild(tl, parts[4], CREW[3], { at: 1.3, from: 'left', drag: 0.45, label: false })      // React Native: buttons
      addBuild(tl, parts[5], CREW[5], { at: 1.55, from: 'bottom', drag: 0.55, label: false })   // Expo: recent work
      tl.fromTo(q('.h-actions .btn'), { scale: 0.7 }, { scale: 1, duration: 0.5, stagger: 0.08, ease: 'back.out(3)', clearProps: 'transform' }, 2.2)
        .to(['.h-photo figcaption', '.h-stack-label'], { opacity: 1, duration: 0.6 }, 2.6)
        .add(finishIntro, 2.8)

      // any input fast-forwards the intro
      skip = () => tl && tl.isActive() && tl.timeScale(6)
      ;['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => addEventListener(e, skip, { passive: true, once: true }))

      // parallax as the hero leaves
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.h-photo img', { yPercent: 10, ease: 'none', scrollTrigger: st })
      gsap.to(frame.current, { yPercent: -14, ease: 'none', scrollTrigger: { ...st } })
      gsap.to(copy.current, { yPercent: -10, ease: 'none', scrollTrigger: { ...st } })
    }))
    return () => {
      alive = false
      ;['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((e) => skip && removeEventListener(e, skip))
      document.querySelectorAll('.crew-layer > *').forEach((n) => n.remove())
      ctx.revert()
    }
  }, [])

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-in">
        <div className="h-copy" ref={copy}>
          <h1 className="h-name" aria-label={profile.name}>
            <span aria-hidden="true">Neel</span>
            <span aria-hidden="true">Bhandari</span>
          </h1>
          <div className="h-text">
            <p className="h-title">{profile.title}</p>
            <p className="h-intro">{profile.intro}</p>
          </div>
          <div className="h-actions">
            <a className="btn btn-light" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn btn-line" href="#work">See my work</a>
          </div>
          <p className="h-recent"><span className="dot" aria-hidden="true" />{profile.recent}</p>
        </div>
        <figure className="h-photo" ref={frame}>
          <img src={portrait} alt="Portrait of Neel Bhandari" width="720" height="900" />
          <figcaption>Neel Bhandari, {profile.location}</figcaption>
        </figure>
      </div>
      <div className="h-stack">
        <p className="h-stack-label"><span>My stack</span><span className="h-stack-hint">Drag to spin, hover to pause</span></p>
        <StackCarousel />
      </div>
    </section>
  )
}
