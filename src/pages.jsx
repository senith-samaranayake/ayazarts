'use client'

import { useActionState, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { artist } from '../data/artist'
import { artworks, artworkShape } from '../data/artworks'
import { exhibitions } from '../data/exhibitions'
import { showUnverified, timeline } from '../data/timeline'
import { ArtworkCard } from './components/ArtworkCard'
import { Button } from '../components/ui/button'
import { prepareContactMessage } from '../app/contact/actions'
const age = () => { const now = new Date(), birth = new Date(`${artist.birthDate}T00:00:00Z`); const year = now.getUTCFullYear(); return year - birth.getUTCFullYear() - (now.getUTCMonth() < birth.getUTCMonth() || (now.getUTCMonth() === birth.getUTCMonth() && now.getUTCDate() < birth.getUTCDate()) ? 1 : 0) }
const whatsapp = (message) => `${artist.whatsapp}?text=${encodeURIComponent(message)}`
const PageIntro = ({ kicker, title, description }) => <section className="page-intro"><p className="eyebrow">{kicker}</p><h1>{title}</h1>{description && <p className="intro-description">{description}</p>}</section>
const SectionLabel = ({ children }) => <p className="eyebrow section-label">{children}</p>

export function HomePage() {
  const featured = artworks.slice(0, 6)
  const latest = [...exhibitions].sort((a, b) => Number(b.year) - Number(a.year)).slice(0, 3)
  return <>
    <section className="hero-home">
      <div className="hero-copy"><p className="eyebrow"><span className="availability-dot" />{artist.availability} <span className="eyebrow-separator">/</span> {artist.location}</p><h1><span className="hero-word">Ayaz</span><br /><em className="hero-word hero-word-second">Ekici</em></h1><p className="hero-role">Painter <i /> Sculptor <i /> Visual Arts Teacher</p><p className="hero-blurb">Painting, sculpture and education—an art practice shaped by colour, contrast and community.</p><div className="hero-buttons"><Link className="button button-primary" href="/gallery">View Gallery <ArrowUpRight size={16} /></Link><Link className="button button-outline" href="/shop">Shop Originals <ArrowUpRight size={16} /></Link></div><span className="hero-index">01 <span /> ARTIST PORTFOLIO</span></div>
      <div className="hero-image"><Image src="/assets/img/hero-bg.jpg" alt="Artwork from Ayaz Ekici’s studio" fill sizes="(max-width: 700px) 90vw, 50vw" priority /><div className="hero-image-caption"><span>SELECTED CANVAS</span><b>Colour finds its own way.</b></div><span className="hero-image-index">AYAZ ARTS · {new Date().getUTCFullYear()}</span></div>
      <a className="hero-scroll" href="#selected-works"><span><ArrowDown size={13} /></span> SCROLL TO EXPLORE</a>
    </section>
    <div className="medium-strip" aria-label="Artistic mediums"><div>{[...artist.mediums, ...artist.mediums].map((medium, i) => <span key={`${medium}-${i}`}>{medium}<i>✳</i></span>)}</div></div>
    <section className="section featured-section" id="selected-works">
      <div className="section-heading" data-reveal><div><SectionLabel>01 / SELECTED WORKS</SectionLabel><h2>Made to be <em>felt.</em></h2></div><Link className="text-link" href="/gallery">Explore all works <ArrowUpRight size={15} /></Link></div>
      <div className="featured-row">{featured.map((art, index) => <ArtworkCard key={art.id} artwork={art} index={index} />)}</div>
    </section>
    <section className="about-teaser section">
      <div className="teaser-image" data-reveal><Image src="/assets/img/about.jpg" alt="Ayaz Ekici in his art practice" fill sizes="(max-width: 700px) 80vw, 40vw" /><span className="image-note">MALATYA, TÜRKİYE<br />1987</span></div>
      <div className="teaser-copy" data-reveal><SectionLabel>02 / ABOUT THE ARTIST</SectionLabel><h2>Art begins with<br /><em>paying attention.</em></h2><p>Born in Malatya and now based in Abu Dhabi, Ayaz Ekici is a painter, sculptor and visual arts teacher whose work moves between canvas, community and classroom.</p><Link className="text-link" href="/about">Meet the artist <ArrowUpRight size={15} /></Link><div className="stats-row"><div><b><span data-count="7">7</span>+</b><span>YEARS TEACHING</span></div><div><b><span data-count="7">7</span></b><span>EXHIBITIONS</span></div><div><b><span data-count="2">2</span></b><span>COUNTRIES</span></div></div></div>
    </section>
    <section className="section exhibition-teaser"><div className="section-heading" data-reveal><div><SectionLabel>03 / EXHIBITIONS & PRESS</SectionLabel><h2>Art in <em>good company.</em></h2></div><Link className="text-link" href="/exhibitions">All exhibitions <ArrowUpRight size={15} /></Link></div><div className="exhibition-list">{latest.map((event) => <article className="exhibition-row" key={event.title}><span>{event.date}</span><div><h3>{event.title}</h3><p>{event.venue}</p></div><a href={event.url} target="_blank" rel="noopener noreferrer" aria-label={`Open source for ${event.title}`}><ArrowUpRight size={17} /></a></article>)}</div></section>
    <section className="cta-band"><SectionLabel>LET’S MAKE SOMETHING MEANINGFUL</SectionLabel><h2>Have a space<br />for <em>something original?</em></h2><div className="hero-buttons"><a className="button button-light" href={whatsapp('Hi Ayaz, I’d like to discuss a commission.')}>Commission a piece <ArrowUpRight size={16} /></a><Link className="button button-ghost-light" href="/contact">Contact Ayaz <ArrowUpRight size={16} /></Link></div></section>
  </>
}

export function AboutPage() {
  return <><PageIntro kicker="THE ARTIST / ABOUT" title={<>A practice grounded<br />in <em>curiosity.</em></>} description="Painter, sculptor, educator and community-minded maker. Based in Abu Dhabi, UAE." />
    <section className="about-profile section"><div className="profile-image" data-reveal><Image src="/assets/img/about.jpg" alt="Portrait of Ayaz Ekici" fill sizes="(max-width: 700px) 80vw, 35vw" /><span className="profile-age">{age()} YEARS<br />YOUNG AT ART</span></div><div className="profile-bio"><SectionLabel>THE STORY SO FAR</SectionLabel>{artist.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<p className="born-note">Born {new Date(`${artist.birthDate}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} · {artist.born}</p></div></section>
    <section className="section timeline-section"><div className="section-heading"><div><SectionLabel>EDUCATION & EXPERIENCE</SectionLabel><h2>A path shaped<br />by <em>making.</em></h2></div><p className="section-note">The places and practices that continue to shape the work.</p></div><div className="timeline-list">{timeline.filter((entry) => showUnverified || !entry.title.includes('Graphic Design')).map((entry) => <article className="timeline-entry" key={`${entry.years}-${entry.title}`}><span className="timeline-years">{entry.years}</span><div><small>{entry.category}</small><h3>{entry.title}</h3><p>{entry.detail}</p></div><span className="timeline-dot" /></article>)}</div></section>
    <section className="skills-section section"><div><SectionLabel>LANGUAGES & TOOLS</SectionLabel><h2>Craft is a<br /><em>conversation.</em></h2><p className="section-note">From colour mixing to contrast, practice is built through attention and repetition.</p><div className="specialties">{artist.specialties.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div><div className="skill-list">{artist.skills.map((skill) => <div className="skill-meter" key={skill.name}><div className="skill-label"><b>{skill.name}</b><span>{skill.value}%{skill.note ? ` · ${skill.note}` : ''}</span></div><div className="skill-track" role="meter" aria-label={skill.name} aria-valuemin="0" aria-valuemax="100" aria-valuenow={skill.value}><span style={{ width: `${skill.value}%` }} /></div></div>)}</div></section>
    <section className="vision-quote"><SectionLabel>VISION</SectionLabel><blockquote>“{artist.vision}”</blockquote><span>AYAZ EKICI · {artist.location.toUpperCase()}</span></section>
  </>
}

function Lightbox({ index, onClose, onChange }) {
  const item = artworks[index]
  const touchStart = useRef(null)
  const onTouchEnd = (event) => {
    if (touchStart.current === null) return
    const delta = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(delta) > 45) onChange((index + (delta < 0 ? 1 : -1) + artworks.length) % artworks.length)
    touchStart.current = null
  }
  return <div className="lightbox-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="lightbox" role="dialog" aria-modal="true" aria-label={`${item.title} artwork`} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={onTouchEnd}><button className="lightbox-close icon-button" onClick={onClose} aria-label="Close image viewer"><X /></button><button className="lightbox-arrow prev icon-button" onClick={() => onChange((index - 1 + artworks.length) % artworks.length)} aria-label="Previous artwork"><ArrowLeft /></button><div className="lightbox-image"><Image src={item.image} alt={`Acrylic painting “${item.title}” by Ayaz Ekici`} fill sizes="(max-width: 700px) 85vw, 80vw" /></div><button className="lightbox-arrow next icon-button" onClick={() => onChange((index + 1) % artworks.length)} aria-label="Next artwork"><ArrowRight /></button><div className="lightbox-caption"><b>{item.title}</b><span>{item.size} · {item.medium}</span><Link href={`/shop/${item.slug}`} onClick={onClose}>View details <ArrowUpRight size={14} /></Link></div></section></div>
}

export function GalleryPage() {
  const [filter, setFilter] = useState('All works')
  const [lightbox, setLightbox] = useState(null)
  const filters = ['All works', 'Vertical', 'Square', 'Large']
  const visible = useMemo(() => artworks.filter((art) => filter === 'All works' || artworkShape(art) === filter.toLowerCase()), [filter])
  const openAt = (index) => { setLightbox(artworks.findIndex((art) => art.id === visible[index].id)) }
  useEffect(() => {
    if (lightbox === null) return
    const previousFocus = document.activeElement
    document.querySelector('.lightbox-close')?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowLeft') setLightbox((n) => (n - 1 + artworks.length) % artworks.length)
      if (event.key === 'ArrowRight') setLightbox((n) => (n + 1) % artworks.length)
      if (event.key === 'Tab') {
        const controls = [...document.querySelectorAll('.lightbox button, .lightbox a')]
        const first = controls[0], last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); if (previousFocus instanceof HTMLElement) previousFocus.focus() }
  }, [lightbox !== null])
  return <><PageIntro kicker="THE WORK / GALLERY" title={<>A collection of<br /><em>colour & form.</em></>} description="Paintings by Ayaz Ekici. Select a work to view it closer." /><section className="section gallery-page"><div className="filter-row" role="group" aria-label="Filter artwork by shape">{filters.map((item) => <button key={item} className={`filter-chip ${filter === item ? 'selected' : ''}`} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<small>{item === 'All works' ? artworks.length : artworks.filter((a) => artworkShape(a) === item.toLowerCase()).length}</small></button>)}</div><div className="gallery-grid">{visible.map((art, i) => <ArtworkCard key={art.id} artwork={art} index={i} onSelect={openAt} />)}</div></section>{lightbox !== null && <Lightbox index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />}</>
}

export function ShopPage() {
  return <><PageIntro kicker="THE SHOP / ORIGINALS" title={<>Art to live<br /><em>with.</em></>} description="Original paintings, each acrylic on canvas. For availability and pricing, please get in touch." /><section className="section shop-page"><div className="shop-note"><span className="eyebrow">10 ORIGINAL WORKS</span><span>Price on request · Inquiries welcome</span></div><div className="shop-grid">{artworks.map((art, i) => <div className="shop-card" key={art.id}><ArtworkCard artwork={art} index={i} shop /><div className="shop-card-bottom"><span>Price on request</span><Link href={`/shop/${art.slug}`} className="text-link">Inquire <ArrowUpRight size={14} /></Link></div></div>)}</div></section></>
}

export function ArtworkDetailPage({ slug }) {
  const artwork = artworks.find((item) => item.slug === slug)
  if (!artwork) return <NotFoundPage />
  const message = `Hi Ayaz, I'm interested in “${artwork.title}” (${artwork.size}).`
  return <section className="detail-page section"><Link href="/shop" className="back-link"><ArrowLeft size={15} /> Back to originals</Link><div className="detail-layout"><div className="detail-art"><div className="detail-art-image"><Image src={artwork.image} alt={`Acrylic painting “${artwork.title}” by Ayaz Ekici`} fill sizes="(max-width: 700px) 90vw, 55vw" /></div><span>ORIGINAL ARTWORK · {artwork.id.toUpperCase()}</span></div><div className="detail-copy"><SectionLabel>ACRYLIC ON CANVAS</SectionLabel><h1>{artwork.title}</h1><p className="detail-price">Price on request</p><p className="detail-description">An original painting by Ayaz Ekici. For current availability, pricing and delivery details, please get in touch.</p><dl className="spec-table"><div><dt>Medium</dt><dd>{artwork.medium}</dd></div><div><dt>Size</dt><dd>{artwork.size}</dd></div><div><dt>Status</dt><dd><span className={`status-badge status-${artwork.status}`}>{artwork.status}</span></dd></div></dl><a className="button button-primary detail-cta" href={whatsapp(message)}>Buy / Inquire on WhatsApp <ArrowUpRight size={16} /></a><a className="detail-email" href={`mailto:${artist.email}?subject=${encodeURIComponent(`Artwork inquiry: ${artwork.title}`)}&body=${encodeURIComponent(message)}`}>Prefer email? {artist.email}</a><p className="privacy-note">No checkout or payment is collected on this site. Your inquiry goes directly to Ayaz.</p></div></div></section>
}

export function ExhibitionsPage() {
  const [year, setYear] = useState('All years')
  const yearOptions = [...new Set(exhibitions.map((item) => item.year))].sort((a, b) => (a === 'Undated' ? 1 : b === 'Undated' ? -1 : Number(b) - Number(a)))
  const years = ['All years', ...yearOptions]
  const filtered = exhibitions.filter((item) => year === 'All years' || item.year === year).sort((a, b) => (a.year === 'Undated' ? 1 : b.year === 'Undated' ? -1 : Number(b.year) - Number(a.year)))
  return <><PageIntro kicker="IN PUBLIC / EXHIBITIONS & PRESS" title={<>Art, shared<br /><em>with others.</em></>} description="Selected exhibitions, workshops and press coverage across Ayaz’s teaching and art practice." /><section className="section exhibitions-page"><div className="filter-row" role="group" aria-label="Filter by year">{years.map((item) => <button key={item} className={`filter-chip ${year === item ? 'selected' : ''}`} aria-pressed={year === item} onClick={() => setYear(item)}>{item}</button>)}</div><div className="exhibition-list">{filtered.map((event, i) => <article className="exhibition-card" key={event.title}><span className="event-index">{String(i + 1).padStart(2, '0')}</span><div className="event-main"><span className="eyebrow">{event.date} · {event.year}</span><h2>{event.title}</h2><p className="event-venue">{event.venue}</p><p>{event.description}</p><a className="text-link" href={event.url} target="_blank" rel="noopener noreferrer">{event.label || 'Open source'} <ExternalLink size={14} /></a></div></article>)}</div></section></>
}

export function ResumePage() {
  const education = timeline.filter((item) => item.category === 'Education')
  const experience = timeline.filter((item) => item.category === 'Experience' && (showUnverified || !item.title.includes('Graphic Design')))
  return <div className="resume-page"><div className="resume-actions"><span className="eyebrow">RESUME / AYAZ EKICI</span><button className="button button-outline no-print" onClick={() => window.print()}>Download PDF <ArrowUpRight size={15} /></button></div><header className="resume-header"><p className="eyebrow">{artist.tagline}</p><h1>Ayaz <em>Ekici</em></h1><p>{artist.location} · {artist.email} · {artist.phone}</p><p>{artist.website}</p></header><div className="resume-columns"><section><SectionLabel>PROFILE</SectionLabel><p>Fine artist and visual arts teacher with more than seven years of teaching experience in Türkiye. Practices painting, sculpture, murals and art education; established school art workshops and organised exhibitions. Based in Abu Dhabi and preparing exhibitions in the UAE.</p><SectionLabel>EXPERIENCE</SectionLabel>{experience.map((item) => <article className="resume-entry" key={item.title}><span>{item.years}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}<SectionLabel>EDUCATION</SectionLabel>{education.map((item) => <article className="resume-entry" key={item.title}><span>{item.years}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</section><aside><SectionLabel>CONTACT</SectionLabel><p>{artist.location}<br /><a href={`mailto:${artist.email}`}>{artist.email}</a><br /><a href={`tel:${artist.phoneLink}`}>{artist.phone}</a></p><SectionLabel>MEDIUMS</SectionLabel><p>{artist.mediums.join(' · ')}</p><SectionLabel>LANGUAGES & TOOLS</SectionLabel>{artist.skills.map((skill) => <p className="resume-skill" key={skill.name}><b>{skill.name}</b><span>{skill.value}%{skill.note ? ` · ${skill.note}` : ''}</span></p>)}<SectionLabel>EXHIBITIONS</SectionLabel><p>Organised seven solo and joint exhibitions under different themes.</p><SectionLabel>AVAILABILITY</SectionLabel><p>{artist.availability}</p></aside></div></div>
}

export function ContactPage() {
  const [state, formAction, pending] = useActionState(prepareContactMessage, { status: 'idle' })
  return <><PageIntro kicker="GET IN TOUCH / CONTACT" title={<>Let’s begin<br /><em>a conversation.</em></>} description="For original artwork, commissions, workshops and collaborations." /><section className="section contact-page"><div className="contact-information"><div className="contact-card"><span className="eyebrow">LOCATION</span><h2>{artist.location}</h2><p>{artist.availability}</p></div><div className="contact-card"><span className="eyebrow">EMAIL</span><a href={`mailto:${artist.email}`}>{artist.email} <ArrowUpRight size={14} /></a></div><div className="contact-card"><span className="eyebrow">PHONE / WHATSAPP</span><a href={`tel:${artist.phoneLink}`}>{artist.phone}</a><a className="text-link" href={artist.whatsapp} target="_blank" rel="noopener noreferrer">Message on WhatsApp <ArrowUpRight size={14} /></a></div><div className="contact-card"><span className="eyebrow">FOLLOW THE WORK</span><div className="social-list">{artist.socials.map((social) => <a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer">{social.label} <ArrowUpRight size={13} /></a>)}</div></div></div><form className="contact-form" action={formAction}><SectionLabel>SEND A NOTE</SectionLabel><label>Your name<input name="name" autoComplete="name" required /></label><label>Email address<input name="email" type="email" autoComplete="email" required /></label><label>Your message<textarea name="message" rows="5" minLength="10" maxLength="2500" required /></label><label className="honeypot" aria-hidden="true">Leave this field empty<input name="website" tabIndex="-1" autoComplete="off" /></label><Button className="button button-primary" type="submit" disabled={pending}>{pending ? 'Preparing message…' : 'Prepare message'} <ArrowUpRight data-icon="inline-end" /></Button><p className="privacy-note">Your details are not stored. After validation, you can open your email app to send the message.</p><p className={`form-feedback ${state.status === 'prepared' ? 'sent' : state.status === 'invalid' ? 'error' : ''}`} aria-live="polite">{state.status === 'invalid' ? 'Please add your name, a valid email and a message of at least 10 characters.' : state.status === 'prepared' ? <>Your message is ready. <a className="text-link" href={state.mailto}>Open your email app</a> to send it.</> : ''}</p></form></section></>
}

export function NotFoundPage() { return <section className="not-found"><span className="eyebrow">404 / PAGE NOT FOUND</span><h1>This page took<br /><em>another turn.</em></h1><p>The address may have changed, or the page may no longer be here.</p><Link className="button button-primary" href="/">Return home <ArrowUpRight size={15} /></Link></section> }
