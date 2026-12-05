import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './components/Hero'
import Practice from './components/Practice'
import Experience from './components/Experience'
import Work from './components/Work'
import Stack from './components/Stack'
import DevLab from './components/DevLab'
import { Nav, Contact } from './components/Chrome'
import { setupScrollBuilds } from './components/builder'
import Crowd from './components/Crowd'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  // cursors build each [data-build] element as it scrolls into view
  useLayoutEffect(() => {
    const undo = setupScrollBuilds(document)
    const fonts = document.fonts?.ready ?? Promise.resolve()
    fonts.then(() => ScrollTrigger.refresh())
    return undo
  }, [])

  // a "You" tag follows the visitor's own pointer, like a shared canvas
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tag = document.createElement('div')
    tag.className = 'you-tag'
    tag.textContent = 'You'
    tag.setAttribute('aria-hidden', 'true')
    document.body.appendChild(tag)
    const xt = gsap.quickTo(tag, 'x', { duration: 0.25, ease: 'power3' })
    const yt = gsap.quickTo(tag, 'y', { duration: 0.25, ease: 'power3' })
    const move = (e) => { tag.classList.add('on'); xt(e.clientX + 16); yt(e.clientY + 18) }
    const leave = () => tag.classList.remove('on')
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); tag.remove() }
  }, [])

  return (
    <>
      <Nav />
      <Crowd />
      <main>
        <Hero />
        <Practice />
        <Experience />
        <Work />
        <Stack />
        <DevLab />
        <Contact />
      </main>
    </>
  )
}
