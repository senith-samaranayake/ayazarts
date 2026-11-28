import type { Metadata } from 'next'
import { AboutPage } from '../../src/pages'

export const metadata: Metadata = {
  title: 'About the Artist',
  description: 'Meet Ayaz Ekici: painter, sculptor, visual arts teacher and community-minded artist based in Abu Dhabi.',
  alternates: { canonical: '/about' },
}

export default function Page() { return <AboutPage /> }
