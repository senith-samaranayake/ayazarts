export type ArtworkStatus = 'available' | 'sold' | 'reserved'
export type Artwork = {
  id: string
  slug: string
  title: string
  size: string
  width: number
  height: number
  medium: 'Acrylic on Canvas'
  image: string
  status: ArtworkStatus
  price?: number
  currency: 'AED'
}

export const artworks: Artwork[] = [
  { id: 'h1', slug: 'the-yacht-at-sunset', title: 'The Yacht at Sunset', size: '50 × 100 cm', width: 50, height: 100, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h1.jpg', status: 'available', currency: 'AED' },
  { id: 'h2', slug: 'the-shades-of-blue', title: 'The Shades of Blue', size: '70 × 100 cm', width: 70, height: 100, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h2.jpg', status: 'available', currency: 'AED' },
  { id: 'h3', slug: 'al-samer-flower', title: 'Al Samer Flower', size: '70 × 100 cm', width: 70, height: 100, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h3.jpg', status: 'available', currency: 'AED' },
  { id: 'h4', slug: 'calligraphy', title: 'Calligraphy', size: '35 × 50 cm', width: 35, height: 50, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h4.jpg', status: 'available', currency: 'AED' },
  { id: 'h5', slug: 'the-vertical-flowers-i', title: 'The Vertical Flowers I', size: '30 × 80 cm', width: 30, height: 80, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h5.jpg', status: 'available', currency: 'AED' },
  { id: 'h6', slug: 'the-vertical-flowers-ii', title: 'The Vertical Flowers II', size: '30 × 80 cm', width: 30, height: 80, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h6.jpg', status: 'available', currency: 'AED' },
  { id: 'h7', slug: 'the-poppy', title: 'The Poppy', size: '50 × 50 cm', width: 50, height: 50, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h7.jpg', status: 'available', currency: 'AED' },
  { id: 'h8', slug: 'the-magnificent-purple', title: 'The Magnificent Purple', size: '50 × 100 cm', width: 50, height: 100, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h8.jpg', status: 'available', currency: 'AED' },
  { id: 'h9', slug: 'the-vertical-flowers-iii', title: 'The Vertical Flowers III', size: '30 × 80 cm', width: 30, height: 80, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h9.jpg', status: 'available', currency: 'AED' },
  { id: 'h10', slug: 'the-poppy-on-top', title: 'The Poppy on Top', size: '70 × 100 cm', width: 70, height: 100, medium: 'Acrylic on Canvas', image: '/assets/img/portfolio/h10.jpg', status: 'available', currency: 'AED' },
]

export const artworkShape = (artwork: Artwork) => {
  if (artwork.width >= 70) return 'large'
  if (artwork.width / artwork.height < 0.65) return 'vertical'
  return 'square'
}
