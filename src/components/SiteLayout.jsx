'use client'

import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react'
import { artist } from '../../data/artist'

const MotionLayer = lazy(() => import('./MotionLayer'))
const nav = [
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Shop', href: '/shop' },
  { label: 'Exhibitions', href: '/exhibitions' },
  { label: 'Resume', href: '/resume' },
]

export function SiteLayout({ children }) {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastY = useRef(0)
  const menuRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => { setDark(window.matchMedia('(prefers-color-scheme: dark)').matches) }, [])
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; document.documentElement.classList.toggle('dark', dark) }, [dark])
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: 'auto' }) }, [pathname])
  useEffect(() => {
    const onScroll = () => { const y = window.scrollY; setVisible(y < 80 || y < lastY.current); lastY.current = y }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector('a')?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus() }
      if (event.key === 'Tab') {
        const links = [...menuRef.current.querySelectorAll('a,button')]
        const first = links[0], last = links[links.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const active = (href) => pathname === href || (href === '/shop' && pathname.startsWith('/shop/'))
  const mobileNav = [{ label: 'Home', href: '/' }, ...nav, { label: 'Contact', href: '/contact' }]
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className={`site-header ${visible ? '' : 'header-hidden'}`}>
      <Link className="brand" href="/" aria-label="Ayaz Arts home"><span className="brand-symbol">A<span>.</span></span><span className="brand-name">AYAZ <b>ARTS</b></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map((item) => <Link key={item.href} href={item.href} className={active(item.href) ? 'active' : ''} aria-current={active(item.href) ? 'page' : undefined}>{item.label}</Link>)}
        <Link href="/contact" className={`nav-contact ${active('/contact') ? 'active' : ''}`}>Contact <ArrowUpRight size={14} aria-hidden="true" /></Link>
      </nav>
      <div className="header-actions">
        <button className="theme-toggle icon-button" type="button" aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`} onClick={() => setDark(!dark)}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
        <button className="mobile-menu-button icon-button" ref={toggleRef} type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {open && <div className="mobile-nav-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
        <nav className="mobile-nav" id="mobile-navigation" ref={menuRef} aria-label="Mobile navigation">
          <span className="eyebrow">EXPLORE AYAZ ARTS</span>
          {mobileNav.map((item, index) => <Link key={item.href} href={item.href} aria-current={active(item.href) ? 'page' : undefined} onClick={() => setOpen(false)}><small>0{index + 1}</small>{item.label}<ArrowUpRight size={17} /></Link>)}
          <p>{artist.location} · {artist.availability}</p>
        </nav>
      </div>}
    </header>
    <Suspense fallback={null}><MotionLayer /></Suspense>
    <main id="main-content"><AnimatePresence mode="wait" initial={false}><motion.div key={pathname} initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }} transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: 'easeOut' }}>{children}</motion.div></AnimatePresence></main>
    <footer className="site-footer">
      <Link className="brand" href="/" aria-label="Ayaz Arts home"><span className="brand-symbol">A<span>.</span></span><span className="brand-name">AYAZ <b>ARTS</b></span></Link>
      <span>© {new Date().getUTCFullYear()} Ayaz Ekici</span>
      <div className="footer-links"><Link href="/contact">Get in touch</Link><a href={artist.socials[1].url} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13} /></a></div>
    </footer>
  </>
}
