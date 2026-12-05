import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { CREW, reduceMotion } from './builder'

/*
  After the intro, a few labelled cursors stay on the page like collaborators on a shared canvas.
  They drift between headings, buttons and images, click, and select things.
  They move out of the way when your pointer comes close, and the presence bar can hide them.
*/
const AMBIENT = CREW.slice(7) // Firebase, ChromaDB, Reanimated, Ollama, Jest, PyTorch
const TARGETS = 'h2, .btn, .wk-vis, .xp-co, .mr-t, .st-row dt, .pr-proof strong, .lab-tab, .ct-mail a, .nav nav a'

const rand = (a, b) => a + Math.random() * (b - a)

function cursorEl(m) {
  const c = document.createElement('div')
  c.className = 'crew-cursor ambient'
  c.style.setProperty('--bg', m.bg)
  c.style.setProperty('--fg', m.fg)
  c.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M3 2l7.5 19 2.6-7.9L21 10.5z" fill="var(--bg)" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>' +
    `<span>${m.name}</span>`
  return c
}

export default function Crowd() {
  const layer = useRef(null)
  const [on, setOn] = useState(() => {
    try { return localStorage.getItem('crowd') !== 'off' } catch { return true }
  })
  const [ready, setReady] = useState(() => !!window.__introDone)
  const [past, setPast] = useState(false)
  const count = typeof window !== 'undefined' && innerWidth < 700 ? 2 : 4
  const crew = AMBIENT.slice(0, count)

  useEffect(() => {
    if (ready) return
    const f = () => setReady(true)
    addEventListener('introdone', f)
    return () => removeEventListener('introdone', f)
  }, [ready])

  // the presence bar appears once you scroll past the hero, so it never covers the stack band
  useEffect(() => {
    const f = () => setPast(scrollY > innerHeight * 0.7)
    f()
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])

  useEffect(() => {
    try { localStorage.setItem('crowd', on ? 'on' : 'off') } catch { /* storage unavailable */ }
  }, [on])

  useEffect(() => {
    const root = layer.current
    // on phones the hero is mostly text, so the cursors join only after it
    const small = innerWidth < 700
    if (!root || !on || !ready || reduceMotion() || (small && !past)) return
    let alive = true
    const agents = crew.map((m, i) => {
      const el = cursorEl(m)
      root.appendChild(el)
      const a = { m, el, pos: { x: i % 2 ? innerWidth + 40 : -40, y: rand(120, innerHeight - 120) }, tween: null, timer: null, busy: false }
      gsap.set(el, { x: a.pos.x, y: a.pos.y, opacity: 0 })
      gsap.to(el, { opacity: 1, duration: 0.4, delay: i * 0.6 })
      return a
    })

    const place = (a) => gsap.set(a.el, { x: a.pos.x, y: a.pos.y })
    const moveTo = (a, x, y, dur, ease = 'power2.inOut') => new Promise((res) => {
      a.tween?.kill()
      a.tween = gsap.to(a.pos, { x, y, duration: dur, ease, onUpdate: () => place(a), onComplete: res, onInterrupt: res })
    })
    const wait = (a, ms) => new Promise((res) => { a.timer = setTimeout(res, ms) })

    const claimed = new Set()
    const pickTarget = () => {
      const els = [...document.querySelectorAll(TARGETS)].filter((e) => {
        if (claimed.has(e)) return false
        const r = e.getBoundingClientRect()
        return r.width > 20 && r.top > 80 && r.bottom < innerHeight - 20 && r.left >= 0 && r.right <= innerWidth
      })
      return els.length && Math.random() < 0.75 ? els[Math.floor(Math.random() * els.length)] : null
    }

    const ripple = (a, x, y) => {
      const r = document.createElement('i')
      r.className = 'crowd-ripple'
      r.style.setProperty('--bg', a.m.bg)
      root.appendChild(r)
      gsap.fromTo(r, { x, y, scale: 0.2, opacity: 0.9 }, { scale: 1.6, opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => r.remove() })
      gsap.to(a.el, { scale: 0.82, duration: 0.08, yoyo: true, repeat: 1 })
    }
    const select = (a, rect) => {
      const b = document.createElement('div')
      b.className = 'crowd-select'
      b.style.setProperty('--bg', a.m.bg)
      Object.assign(b.style, { left: rect.left - 6 + 'px', top: rect.top - 4 + 'px', width: rect.width + 12 + 'px', height: rect.height + 8 + 'px' })
      root.appendChild(b)
      gsap.fromTo(b, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.25 })
      gsap.to(b, { opacity: 0, duration: 0.4, delay: 1.3, onComplete: () => b.remove() })
    }

    const live = async (a, i) => {
      await wait(a, 400 + i * 700)
      while (alive) {
        if (a.busy) { await wait(a, 300); continue }
        if (a.target) claimed.delete(a.target)
        const t = pickTarget()
        a.target = t
        if (t) claimed.add(t)
        let x, y, rect
        if (t) {
          // park beside the element, not on top of its text
          rect = t.getBoundingClientRect()
          const right = rect.right + 130 < innerWidth && (Math.random() < 0.6 || rect.left < 60)
          x = right ? rect.right + rand(6, 18) : rect.left - rand(26, 40)
          y = rect.top + rect.height * rand(0.55, 0.9)
        } else {
          // wander to an empty spot, not onto text
          for (let k = 0; k < 8; k++) {
            x = rand(40, innerWidth - 140)
            y = rand(100, innerHeight - 60)
            const under = document.elementFromPoint(x, y)
            if (!under?.closest('p, h1, h2, h3, li, a, button, dd, dt, img, .wk-vis')) break
          }
        }
        const dist = Math.hypot(x - a.pos.x, y - a.pos.y)
        await moveTo(a, x, y, Math.min(2.4, Math.max(0.6, dist / 420)))
        if (!alive) break
        if (t && !a.busy) {
          const roll = Math.random()
          if (roll < 0.4) { const rr = t.getBoundingClientRect(); ripple(a, Math.min(Math.max(x, rr.left + 6), rr.right - 6), y) }
          else if (roll < 0.75) select(a, t.getBoundingClientRect())
        }
        await wait(a, rand(900, 2600))
      }
    }
    agents.forEach(live)

    // step aside when the visitor's pointer gets close
    const onMove = (e) => {
      for (const a of agents) {
        const dx = a.pos.x - e.clientX, dy = a.pos.y - e.clientY
        const d = Math.hypot(dx, dy)
        if (d < 110 && !a.busy) {
          a.busy = true
          const k = 170 / (d || 1)
          const nx = Math.min(innerWidth - 120, Math.max(20, a.pos.x + dx * k))
          const ny = Math.min(innerHeight - 40, Math.max(90, a.pos.y + dy * k))
          moveTo(a, nx, ny, 0.45, 'power3.out').then(() => { a.busy = false })
        }
      }
    }
    addEventListener('pointermove', onMove, { passive: true })

    return () => {
      alive = false
      removeEventListener('pointermove', onMove)
      agents.forEach((a) => { a.tween?.kill(); clearTimeout(a.timer) })
      root.innerHTML = ''
    }
  }, [on, ready, past && innerWidth < 700]) // eslint-disable-line react-hooks/exhaustive-deps

  if (reduceMotion()) return null
  return (
    <>
      <div className="crowd-layer" ref={layer} aria-hidden="true" />
      <div className={`presence ${ready && past ? 'in' : ''}`}>
        <span className="presence-faces" aria-hidden="true">
          {crew.map((m) => <i key={m.name} style={{ background: m.bg, color: m.fg }}>{m.name[0]}</i>)}
        </span>
        <span className="presence-text">{on ? `${crew.length} cursors on this page` : 'Cursors hidden'}</span>
        <button onClick={() => setOn((v) => !v)} aria-pressed={!on}>{on ? 'Hide' : 'Show'}</button>
      </div>
    </>
  )
}
