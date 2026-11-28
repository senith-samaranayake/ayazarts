import type { Metadata, Viewport } from 'next'
import { DM_Mono, DM_Sans, Playfair_Display } from 'next/font/google'
import type { ReactNode } from 'react'
import { artist } from '../data/artist'
import { SiteLayout } from '../src/components/SiteLayout'
import '../src/globals.css'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: artist.name,
  url: 'https://www.ayazarts.com',
  jobTitle: artist.tagline,
  email: artist.email,
  telephone: artist.phone,
  address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressCountry: 'AE' },
  sameAs: artist.socials.map((social) => social.url),
}
const dmSans = DM_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-dm-sans', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin', 'latin-ext'], variable: '--font-playfair', display: 'swap' })
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ayazarts.com'),
  title: { default: 'Ayaz Arts — Ayaz Ekici', template: '%s | Ayaz Arts' },
  description: 'Ayaz Ekici is a painter, sculptor and visual arts teacher based in Abu Dhabi. Discover original paintings, exhibitions and art practice.',
  openGraph: {
    type: 'website',
    siteName: 'Ayaz Arts',
    title: 'Ayaz Arts — Ayaz Ekici',
    description: 'Painter, sculptor and visual arts teacher based in Abu Dhabi, UAE.',
    images: [{ url: '/assets/img/portfolio/h2.jpg', alt: 'The Shades of Blue by Ayaz Ekici' }],
  },
  twitter: { card: 'summary_large_image', images: ['/assets/img/portfolio/h2.jpg'] },
  icons: { icon: '/assets/img/favicon.png', apple: '/assets/img/apple-touch-icon.png' },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = { themeColor: '#f6f3ee', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" data-scroll-behavior="smooth" className={`${dmSans.variable} ${playfair.variable} ${dmMono.variable}`}><body><SiteLayout>{children}</SiteLayout><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }} /></body></html>
}
