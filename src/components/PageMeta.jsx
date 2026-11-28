import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { artist } from '../../data/artist'
import { artworks } from '../../data/artworks'

const pageMeta = {
  '/': ['Ayaz Arts — Ayaz Ekici', 'Explore the paintings, sculpture and art education practice of Ayaz Ekici, based in Abu Dhabi, UAE.'],
  '/about': ['About the Artist — Ayaz Arts', 'Meet Ayaz Ekici: painter, sculptor, visual arts teacher and community-minded artist based in Abu Dhabi.'],
  '/gallery': ['Gallery — Ayaz Arts', 'Browse original paintings by Ayaz Ekici, an artist working across colour, canvas and form.'],
  '/shop': ['Shop Originals — Ayaz Arts', 'Explore original acrylic paintings on canvas by Ayaz Ekici. Inquire directly for price and availability.'],
  '/exhibitions': ['Exhibitions & Press — Ayaz Arts', 'Selected exhibitions, art workshops and press coverage from Ayaz Ekici’s practice.'],
  '/resume': ['Resume — Ayaz Ekici', 'Education, experience, exhibitions and skills of Ayaz Ekici, visual arts teacher and fine artist.'],
  '/contact': ['Contact — Ayaz Arts', 'Contact Ayaz Ekici about original artwork, commissions, workshops and collaborations.'],
}

export function PageMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const artwork = pathname.startsWith('/shop/') ? artworks.find((item) => `/shop/${item.slug}` === pathname) : undefined
    const [title, description] = artwork ? [`${artwork.title} — Ayaz Arts`, `View ${artwork.title}, an original ${artwork.medium.toLowerCase()} by Ayaz Ekici. ${artwork.size}.`] : pageMeta[pathname] || ['Page not found — Ayaz Arts', 'The requested page could not be found.']
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:image"]')?.setAttribute('content', artwork?.image || '/assets/img/portfolio/h2.jpg')
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `https://www.ayazarts.com${pathname}`
    let schema = document.getElementById('ayaz-jsonld')
    if (!schema) { schema = document.createElement('script'); schema.id = 'ayaz-jsonld'; schema.type = 'application/ld+json'; document.head.appendChild(schema) }
    schema.textContent = JSON.stringify(artwork ? { '@context': 'https://schema.org', '@type': 'VisualArtwork', name: artwork.title, image: `${window.location.origin}${artwork.image}`, creator: { '@type': 'Person', name: artist.name }, artMedium: artwork.medium, size: artwork.size, offers: { '@type': 'Offer', priceCurrency: artwork.currency, availability: 'https://schema.org/InStock', description: 'Price on request' } } : { '@context': 'https://schema.org', '@type': 'Person', name: artist.name, url: 'https://www.ayazarts.com', jobTitle: artist.tagline, email: artist.email, telephone: artist.phone, address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressCountry: 'AE' }, sameAs: artist.socials.map((social) => social.url) })
  }, [pathname])
  return null
}
