import { useEffect, useRef, useState } from 'react'

const artworks = [
  { title: 'The yacht at sunset', medium: 'Acrylic on canvas', image: 'h1.jpg', category: 'Painting', shape: 'tall' },
  { title: 'The shades of blue', medium: 'Oil on canvas', image: 'h2.jpg', category: 'Painting', shape: 'wide' },
  { title: 'Al Samer Flower', medium: 'Acrylic on canvas', image: 'h3.jpg', category: 'Painting', shape: 'square' },
  { title: 'Calligraphy', medium: 'Mixed media', image: 'h4.jpg', category: 'Calligraphy', shape: 'tall' },
  { title: 'The vertical flowers', medium: 'Oil on canvas', image: 'h5.jpg', category: 'Painting', shape: 'square' },
  { title: 'Garden in bloom', medium: 'Acrylic on canvas', image: 'h6.jpg', category: 'Painting', shape: 'wide' },
  { title: 'The poppy', medium: 'Oil on canvas', image: 'h7.jpg', category: 'Painting', shape: 'tall' },
  { title: 'The magnificent purple', medium: 'Acrylic on canvas', image: 'h8.jpg', category: 'Painting', shape: 'square' },
  { title: 'Quiet forms', medium: 'Sculpture', image: 'h9.jpg', category: 'Sculpture', shape: 'wide' },
  { title: 'Poppy on top', medium: 'Oil on canvas', image: 'h10.jpg', category: 'Painting', shape: 'tall' },
]

const categories = ['All works', 'Painting', 'Calligraphy', 'Sculpture']
const navItems = [
  ['Work', '#work'],
  ['The artist', '#artist'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Ayaz Arts — home">
        <span className="wordmark-mark">A<span>.</span></span>
        <span className="wordmark-name">AYAZ <b>ARTS</b></span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="mailto:info@ayazarts.com">Say hello <Arrow diagonal /></a>
      </nav>
    </header>
  )
}

function ArtworkCard({ artwork, index, onOpen }) {
  return (
    <button className={`art-card art-card-${artwork.shape}`} type="button" onClick={() => onOpen(artwork)} aria-label={`View ${artwork.title}, ${artwork.medium}`}>
      <span className="art-image-wrap">
        <img src={`/assets/img/portfolio/${artwork.image}`} alt={artwork.title} loading={index < 3 ? 'eager' : 'lazy'} />
        <span className="art-open" aria-hidden="true">↗</span>
      </span>
      <span className="art-caption"><span><b>{artwork.title}</b><small>{artwork.medium}</small></span><span className="art-number">{String(index + 1).padStart(2, '0')}</span></span>
    </button>
  )
}

function ArtworkDialog({ artwork, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!artwork) return undefined
    const previousFocus = document.activeElement
    dialogRef.current?.querySelector('.dialog-close')?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button, a[href]')
        if (!focusable?.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus?.()
    }
  }, [artwork, onClose])

  if (!artwork) return null
  return (
    <div className="art-dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="art-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Close artwork details">×</button>
        <img src={`/assets/img/portfolio/${artwork.image}`} alt={artwork.title} />
        <div className="dialog-copy"><span className="eyebrow">SELECTED WORK · {artwork.category.toUpperCase()}</span><h2 id="dialog-title">{artwork.title}</h2><p>{artwork.medium}</p><a href="mailto:info@ayazarts.com?subject=Artwork%20enquiry">Enquire about this work <Arrow diagonal /></a></div>
      </section>
    </div>
  )
}

function App() {
  const [filter, setFilter] = useState('All works')
  const [selectedArtwork, setSelectedArtwork] = useState(null)
  const visibleArtworks = artworks.filter((artwork) => filter === 'All works' || artwork.category === filter)

  return (
    <>
      <Header />
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> ARTIST · EDUCATOR · UAE</p>
            <h1 id="hero-title">A life in<br /><span>colour</span> &amp; form.</h1>
            <div className="hero-foot">
              <p>Ayaz Ekici makes art that listens to place, memory, and the people who bring a space to life.</p>
              <a className="round-link" href="#work" aria-label="Explore selected work"><Arrow /></a>
            </div>
            <span className="hero-index">01 <i /> 04</span>
          </div>
          <div className="hero-visual">
            <img src="/assets/img/hhhh.jpg" alt="Ayaz Ekici painting at his easel" />
            <div className="hero-note"><span>IN THE STUDIO</span><b>Making room<br />for wonder.</b></div>
            <span className="hero-side-label">ABU DHABI · UNITED ARAB EMIRATES</span>
          </div>
          <a href="#artist" className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE</a>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div><p className="eyebrow">A FEW THINGS MADE</p><h2 id="work-title">Selected <em>works</em></h2></div>
            <p className="section-aside">An evolving collection across canvas, wall, and form.<br />Each piece begins with a curiosity.</p>
          </div>
          <div className="gallery-controls" role="group" aria-label="Filter artworks">
            {categories.map((category) => <button key={category} type="button" className={filter === category ? 'filter-button active' : 'filter-button'} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}<span>{category === 'All works' ? artworks.length : artworks.filter((art) => art.category === category).length}</span></button>)}
          </div>
          <div className="art-grid">
            {visibleArtworks.map((artwork, index) => <ArtworkCard key={artwork.image} artwork={artwork} index={index} onOpen={setSelectedArtwork} />)}
          </div>
          <div className="gallery-end"><span>MADE WITH CURIOSITY, KEPT WITH CARE</span><span>10 WORKS <i>·</i> 3 DISCIPLINES</span></div>
        </section>

        <section className="artist-section" id="artist" aria-labelledby="artist-title">
          <div className="artist-image"><img src="/assets/img/about.jpg" alt="Ayaz Ekici in his art practice" loading="lazy" /><span className="image-stamp">A<br />E</span></div>
          <div className="artist-copy">
            <p className="eyebrow">A LITTLE ABOUT THE ARTIST</p>
            <h2 id="artist-title">Rooted in one place.<br /><em>Curious about everywhere.</em></h2>
            <p className="artist-lede">I&apos;m Ayaz Ekici — a Turkish visual artist, educator, and maker currently based in the UAE.</p>
            <p>My practice moves between painting, sculpture, murals, and the shared joy of making. I believe art can make a classroom more alive, a wall more welcoming, and a community feel a little closer.</p>
            <a className="text-link" href="#journey">A longer story <Arrow diagonal /></a>
            <div className="artist-facts"><span><b>1987</b><small>Born in Malatya</small></span><span><b>2015</b><small>Fine Arts graduate</small></span><span><b>Abu Dhabi</b><small>Home, for now</small></span></div>
          </div>
        </section>

        <section className="journey-section" id="journey" aria-labelledby="journey-title">
          <div className="journey-heading"><p className="eyebrow">A PRACTICE IN MOTION</p><h2 id="journey-title">The work is never<br /><em>just the work.</em></h2><p>Teaching, learning, and making have always belonged to the same story.</p></div>
          <div className="timeline">
            <article className="timeline-item"><span>01 / 2011—15</span><div><h3>Finding the form</h3><p>Studied sculpture at Atatürk University before completing a degree in Visual Arts at İnönü University in Malatya.</p></div><span className="timeline-mark">↗</span></article>
            <article className="timeline-item"><span>02 / 2016—22</span><div><h3>Art in the classroom</h3><p>Taught visual arts in Türkiye, building school workshops and bringing student exhibitions to life.</p></div><span className="timeline-mark">↗</span></article>
            <article className="timeline-item"><span>03 / 2022—23</span><div><h3>Care through creativity</h3><p>Explored elderly care and the healing potential of art, volunteering in care centres for 18 months.</p></div><span className="timeline-mark">↗</span></article>
            <article className="timeline-item"><span>04 / TODAY</span><div><h3>A new chapter in the Emirates</h3><p>Based in the UAE, creating new work, learning the region&apos;s stories, and preparing for future exhibitions.</p></div><span className="timeline-mark">↗</span></article>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-orbit" aria-hidden="true">LET&apos;S MAKE SOMETHING MEANINGFUL · LET&apos;S MAKE SOMETHING MEANINGFUL ·</div>
          <p className="eyebrow">OPEN FOR COLLABORATION &amp; CONVERSATION</p>
          <h2 id="contact-title">Have an idea?<br /><em>Let&apos;s give it colour.</em></h2>
          <a className="contact-link" href="mailto:info@ayazarts.com">info@ayazarts.com <Arrow diagonal /></a>
          <div className="contact-bottom"><span>ABU DHABI, UAE</span><a href="tel:+971526858018">+971 52 685 8018</a><a href="https://www.instagram.com/ayaz.arts" target="_blank" rel="noreferrer">INSTAGRAM <Arrow diagonal /></a></div>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark footer-wordmark" href="#top"><span className="wordmark-mark">A<span>.</span></span><span className="wordmark-name">AYAZ <b>ARTS</b></span></a><span>© {new Date().getFullYear()} Ayaz Ekici. Made with intention.</span><a href="#top">BACK TO TOP ↑</a></footer>
      <ArtworkDialog artwork={selectedArtwork} onClose={() => setSelectedArtwork(null)} />
    </>
  )
}

export default App
