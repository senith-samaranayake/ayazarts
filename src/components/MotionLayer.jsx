'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export default function MotionLayer() {
  const pathname = usePathname()
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis
    let frame
    if (!reduced && window.innerWidth >= 768) {
      lenis = new Lenis({ duration: 1, smoothWheel: true })
      const tick = (time) => { lenis.raf(time); frame = requestAnimationFrame(tick) }
      frame = requestAnimationFrame(tick)
    }
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.utils.toArray('[data-reveal]').forEach((node) => {
          gsap.fromTo(node, { y: 18, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: node, start: 'top 88%', once: true } })
        })
        if (window.innerWidth >= 768) {
          gsap.utils.toArray('.featured-row').forEach((row) => {
            const distance = row.scrollWidth - row.clientWidth
            if (distance > 0) gsap.to(row, { x: -distance, ease: 'none', scrollTrigger: { trigger: row, start: 'top 35%', end: `+=${distance}`, pin: row, scrub: 1, invalidateOnRefresh: true } })
          })
          const hero = document.querySelector('.hero-home')
          const heroImage = document.querySelector('.hero-image img')
          if (hero && heroImage) gsap.to(heroImage, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } })
        }
        gsap.utils.toArray('[data-count]').forEach((counter) => {
          const target = Number(counter.dataset.count)
          gsap.fromTo(counter, { innerHTML: 0 }, { innerHTML: target, duration: 1, ease: 'power2.out', snap: { innerHTML: 1 }, scrollTrigger: { trigger: counter, start: 'top 90%', once: true } })
        })
      }
    })
    return () => { ctx.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()); if (frame) cancelAnimationFrame(frame); lenis?.destroy() }
  }, [pathname])
  return null
}
