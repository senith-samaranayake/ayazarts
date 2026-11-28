import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { artist } from '../../../data/artist'
import { artworks } from '../../../data/artworks'
import { ArtworkDetailPage } from '../../../src/pages'

export function generateStaticParams() { return artworks.map(({ slug }) => ({ slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const artwork = artworks.find((item) => item.slug === slug)
  if (!artwork) return { title: 'Artwork not found' }
  return {
    title: artwork.title,
    description: `View ${artwork.title}, an original ${artwork.medium.toLowerCase()} by Ayaz Ekici. ${artwork.size}.`,
    openGraph: { images: [{ url: artwork.image, alt: `${artwork.title} by Ayaz Ekici` }] },
    alternates: { canonical: `/shop/${artwork.slug}` },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const artwork = artworks.find((item) => item.slug === slug)
  if (!artwork) notFound()
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: artwork.title,
    image: `https://www.ayazarts.com${artwork.image}`,
    creator: { '@type': 'Person', name: artist.name },
    artMedium: artwork.medium,
    size: artwork.size,
    additionalProperty: { '@type': 'PropertyValue', name: 'Availability', value: artwork.status },
  }
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} /><ArtworkDetailPage slug={slug} /></>
}
