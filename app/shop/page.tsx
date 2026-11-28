import type { Metadata } from 'next'
import { ShopPage } from '../../src/pages'

export const metadata: Metadata = {
  title: 'Shop Originals',
  description: 'Explore original acrylic paintings on canvas by Ayaz Ekici. Inquire directly for price and availability.',
  alternates: { canonical: '/shop' },
}

export default function Page() { return <ShopPage /> }
