import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ringOuter, ringInner } from '../data'

const FONT = '"Schibsted Grotesk", "Helvetica Neue", Arial, sans-serif'

// A white pill with the tool's name and a coloured dot, drawn to a canvas texture
function pillTexture(text, dot) {
  const s = 2, px = 30 * s, padX = 22 * s, h = 64 * s, dotR = 6 * s
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  ctx.font = `600 ${px}px ${FONT}`
  const tw = ctx.measureText(text).width
  c.width = Math.ceil(tw + padX * 2 + dotR * 3)
  c.height = h
  const r = h / 2
  ctx.beginPath()
  ctx.roundRect(1, 1, c.width - 2, h - 2, r - 1)
  ctx.fillStyle = '#ffffff'
  ctx.fill()
  ctx.fillStyle = dot
  ctx.beginPath(); ctx.arc(padX * 0.75 + dotR, r, dotR, 0, Math.PI * 2); ctx.fill()
  ctx.font = `600 ${px}px ${FONT}`
  ctx.fillStyle = '#141a2e'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, padX * 0.75 + dotR * 3, r + 2)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  return { tex, aspect: c.width / c.height }
}

/*
  The tech stack as a 3D carousel in its own band at the foot of the hero, so it never sits under text.
  Mobile tools run on one track, AI tools on another, turning the opposite way.
  Pills fly in from the left and right edges after the intro. Drag to spin, hover to lift a pill.
*/
export default function StackCarousel() {
  const mount = useRef(null)

  useEffect(() => {
    const el = mount.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { el.classList.add('no-gl'); return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 5.5, 16)
    camera.lookAt(0, 0.4, 0)

    // sizes are given in screen pixels and converted to scene units on resize
    const tracks = [
      { list: ringOuter, yPx: 16, rxFrac: 0.9, rz: 3.4, speed: 0.045, dot: '#2340e6', hPx: 38, y: 0, rx: 10, h: 1 },
      { list: ringInner, yPx: -42, rxFrac: 0.7, rz: 2.6, speed: -0.06, dot: '#ffb020', hPx: 32, y: 0, rx: 8, h: 1 },
    ]
    const pills = []
    let disposed = false
    const build = () => {
      if (disposed) return
      tracks.forEach((t) => {
        t.list.forEach((name, i) => {
          const { tex, aspect } = pillTexture(name, t.dot)
          const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false })
          const sp = new THREE.Sprite(mat)
          sp.scale.set(t.h * aspect, t.h, 1)
          scene.add(sp)
          pills.push({ sp, mat, t, aspect, angle: (i / t.list.length) * Math.PI * 2, side: i % 2 ? 1 : -1, p: { v: 0 }, hover: 0 })
        })
      })
      if (introDone) flyIn()
    }
    let introDone = reduce || !!window.__introDone, flown = false
    const flyIn = () => {
      if (flown || !pills.length) return
      flown = true
      pills.forEach((pl, i) => gsap.to(pl.p, { v: 1, duration: reduce ? 0 : 1.8, delay: reduce ? 0 : i * 0.05, ease: 'expo.out' }))
    }
    const onIntro = () => { introDone = true; flyIn() }
    addEventListener('introdone', onIntro)
    const fontReady = document.fonts?.load ? document.fonts.load(`600 30px ${FONT}`).catch(() => {}) : Promise.resolve()
    Promise.race([fontReady, new Promise((r) => setTimeout(r, 1500))]).then(build)

    // size: tracks span the band's width; pills keep a readable pixel height
    const fit = 1
    let narrow = false
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const dist = camera.position.length()
      const visH = 2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const u = visH / h // scene units per pixel
      const halfW = (visH / 2) * camera.aspect
      narrow = w < 640
      tracks.forEach((t) => {
        t.h = t.hPx * (narrow ? 0.82 : 1) * u
        t.y = t.yPx * u
        t.rx = halfW * t.rxFrac
      })
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    // ---- interaction: drag to spin, hover to lift, scroll nudges ----
    let vel = 0, dragging = false, lastX = 0
    const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(-9, -9)
    const down = (e) => { dragging = true; lastX = e.clientX; el.setPointerCapture?.(e.pointerId); el.classList.add('grabbing') }
    const move = (e) => {
      const r = el.getBoundingClientRect()
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
      if (dragging) { vel += (e.clientX - lastX) * 0.0009; lastX = e.clientX }
    }
    const up = () => { dragging = false; el.classList.remove('grabbing') }
    const leave = () => { ndc.set(-9, -9) }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('pointerleave', leave)
    let lastY = scrollY
    const onScroll = () => { vel += (scrollY - lastY) * 0.00025; lastY = scrollY }
    addEventListener('scroll', onScroll, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el)

    const v3 = new THREE.Vector3()
    let raf, last = performance.now()
    const tick = () => {
      raf = requestAnimationFrame(tick)
      const now = performance.now(), dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (!visible) return
      vel *= 0.94
      // which pill is under the pointer?
      ray.setFromCamera(ndc, camera)
      const hits = ray.intersectObjects(pills.map((p) => p.sp))
      const hovered = hits.length ? hits[0].object : null
      el.style.cursor = dragging ? 'grabbing' : hovered ? 'pointer' : 'grab'
      const slow = hovered && !dragging ? 0.25 : 1

      for (const pl of pills) {
        const t = pl.t
        if (!reduce) pl.angle += (dt * t.speed * slow) + vel * Math.sign(t.speed)
        const v = pl.p.v
        const tx = Math.cos(pl.angle) * t.rx * fit
        const tz = Math.sin(pl.angle) * t.rz
        const sx = pl.side * (t.rx + 10) * fit
        pl.sp.position.set(sx + (tx - sx) * v, t.y, -2 + (tz + 2) * v)
        // nearer pills are larger and brighter; far ones recede
        const depth = (tz / t.rz + 1) / 2 // 0 back, 1 front
        pl.hover += ((pl.sp === hovered ? 1 : 0) - pl.hover) * 0.15
        const k = (0.7 + depth * 0.3) * (1 + pl.hover * 0.22)
        pl.sp.scale.set(t.h * pl.aspect * k, t.h * k, 1)
        pl.sp.renderOrder = Math.round(depth * 100)
        pl.sp.getWorldPosition(v3)
        pl.mat.opacity = v * (0.22 + depth * 0.78)
      }
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      disposed = true
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect()
      removeEventListener('introdone', onIntro); removeEventListener('scroll', onScroll)
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('pointerleave', leave)
      pills.forEach((p) => { gsap.killTweensOf(p.p); p.mat.map.dispose(); p.mat.dispose() })
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  return <div className="stack-canvas" ref={mount} aria-hidden="true" />
}
