import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { profile } from '../data'

const links = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['work', 'Work'],
  ['lab', 'Lab'],
]

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

// a label whose letters roll up to a copy of themselves on hover
function Roll({ text }) {
  return (
    <span className="roll" aria-label={text}>
      {[...text].map((c, i) => (
        <span className="roll-ch" key={i} style={{ '--d': `${i * 18}ms` }} aria-hidden="true" data-c={c === ' ' ? '\u00a0' : c}>
          {c === ' ' ? '\u00a0' : c}
        </span>
      ))}
    </span>
  )
}

export function Nav() {
  const root = useRef(null)
  const navRef = useRef(null)
  const pill = useRef(null)
  const [onHero, setOnHero] = useState(true)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const hoverId = useRef(null)

  // entrance: brand and links drop in one after another
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from(['.brand', '.nav nav > a', '.burger'], { y: -28, opacity: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.1, clearProps: 'transform,opacity' })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    let lastY = scrollY
    const onScroll = () => {
      const hero = document.getElementById('top')
      setOnHero(hero ? hero.getBoundingClientRect().bottom > 100 : false)
      const dark = document.getElementById('lab')?.getBoundingClientRect()
      document.documentElement.classList.toggle('nav-on-dark', !!dark && dark.top < 40 && dark.bottom > 40)
      let cur = ''
      for (const [id] of links) {
        const r = document.getElementById(id)?.getBoundingClientRect()
        if (r && r.top < innerHeight * 0.4) cur = id
      }
      setActive(cur)
      const bar = document.querySelector('.progress i')
      const h = document.documentElement.scrollHeight - innerHeight
      if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`
      // tuck the bar away while reading down, bring it back on the way up
      const dy = scrollY - lastY
      if (Math.abs(dy) > 6) setHidden(dy > 0 && scrollY > innerHeight * 0.9)
      lastY = scrollY
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // a pill slides under the hovered link, and rests under the current section
  const movePill = (target, instant) => {
    const p = pill.current, n = navRef.current
    if (!p || !n || matchMedia('(max-width: 860px)').matches) return
    if (!target) { gsap.to(p, { opacity: 0, scale: 0.8, duration: 0.25 }); return }
    const r = target.getBoundingClientRect(), nr = n.getBoundingClientRect()
    gsap.to(p, { x: r.left - nr.left, width: r.width, opacity: 1, scale: 1, duration: instant ? 0 : 0.45, ease: 'expo.out' })
  }
  useEffect(() => {
    if (hoverId.current) return
    const el = navRef.current?.querySelector(`a[href="#${active}"]`)
    movePill(el || null)
  }, [active])
  useEffect(() => {
    const r = () => movePill(navRef.current?.querySelector(`a[href="#${active}"]`), true)
    addEventListener('resize', r)
    return () => removeEventListener('resize', r)
  }, [active])

  const enter = (e, id) => { hoverId.current = id; movePill(e.currentTarget) }
  const leaveNav = () => { hoverId.current = null; movePill(navRef.current?.querySelector(`a[href="#${active}"]`) || null) }
  const click = (e, id) => { e.preventDefault(); setOpen(false); go(id) }
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    if (open) addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [open])

  return (
    <header ref={root} className={`nav ${onHero ? 'on-hero' : 'solid'} ${open ? 'open' : ''} ${hidden && !open ? 'tucked' : ''}`}>
      <div className="nav-in">
        <a className="brand" href="#top" onClick={(e) => click(e, 'top')}>
          <span className="brand-mark" aria-hidden="true"><span>NB</span></span>
          <span className="brand-name"><Roll text="Neel Bhandari" /></span>
        </a>
        <nav aria-label="Sections" ref={navRef} onPointerLeave={leaveNav}>
          <span className="nav-pill" ref={pill} aria-hidden="true" />
          {links.map(([id, label], i) => (
            <a key={id} href={`#${id}`} style={{ '--i': i }} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined}
              onPointerEnter={(e) => enter(e, id)} onClick={(e) => click(e, id)}>
              <Roll text={label} />
            </a>
          ))}
          <a className="nav-cta" style={{ '--i': links.length }} href={`mailto:${profile.email}`}><Roll text="Email me" /><span className="cta-arrow" aria-hidden="true">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12 12 4M6 4h6v6" /></svg></span></a>
        </nav>
        <button className="burger" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}><span /><span /></button>
      </div>
      <div className="progress" aria-hidden="true"><i /></div>
    </header>
  )
}

export function Contact() {
  const root = useRef(null)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { setCopied(false) }
  }
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section className="contact" id="contact" ref={root}>
      <div className="wrap">
        <h2 className="ct-title" data-build="left" aria-label="Have an app or an AI feature to build?">
          <span className="ln" aria-hidden="true"><span>Have an app or an AI</span></span>
          <span className="ln" aria-hidden="true"><span>feature to build?</span></span>
        </h2>
        <p className="ct-sub">Email is the quickest way to reach me.</p>
        <div className="ct-mail">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="btn btn-line" onClick={copy}>{copied ? 'Copied' : 'Copy address'}</button>
        </div>
        <ul className="ct-links" data-build-each="">
          <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">neel-bhandari</a></li>
          <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">neel-turbo</a></li>
          <li><span>Phone</span><a href={profile.phoneHref}>{profile.phone}</a></li>
          <li><span>Based in</span><p>{profile.location}</p></li>
        </ul>
        <footer className="ft">
          <span>© {new Date().getFullYear()} Neel Bhandari</span>
          <span>Built with React, Three.js and GSAP</span>
          <a href="#top" onClick={(e) => { e.preventDefault(); go('top') }}>Back to top</a>
        </footer>
      </div>
    </section>
  )
}
