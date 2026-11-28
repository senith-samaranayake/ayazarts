import type { Metadata } from 'next'
import { ContactPage } from '../../src/pages'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Ayaz Ekici about original artwork, commissions, workshops and collaborations.',
  alternates: { canonical: '/contact' },
}

export default function Page() { return <ContactPage /> }
