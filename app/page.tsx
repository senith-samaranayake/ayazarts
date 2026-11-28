import type { Metadata } from 'next'
import { HomePage } from '../src/pages'

export const metadata: Metadata = {
  title: 'Ayaz Ekici — Painter, Sculptor & Visual Arts Teacher',
  description: 'Explore the paintings, sculpture and art education practice of Ayaz Ekici, based in Abu Dhabi, UAE.',
  alternates: { canonical: '/' },
}

export default function Page() { return <HomePage /> }
