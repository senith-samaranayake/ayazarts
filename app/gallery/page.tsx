import type { Metadata } from 'next'
import { GalleryPage } from '../../src/pages'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse original paintings by Ayaz Ekici, an artist working across colour, canvas and form.',
  alternates: { canonical: '/gallery' },
}

export default function Page() { return <GalleryPage /> }
