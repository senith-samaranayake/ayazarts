import type { MetadataRoute } from 'next'
import { artworks } from '../data/artworks'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/gallery', '/shop', '/exhibitions', '/resume', '/contact']
  return [
    ...routes.map((route) => ({ url: `https://www.ayazarts.com${route}`, changeFrequency: 'monthly' as const })),
    ...artworks.map((artwork) => ({ url: `https://www.ayazarts.com/shop/${artwork.slug}`, changeFrequency: 'monthly' as const })),
  ]
}
