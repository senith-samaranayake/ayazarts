import type { Metadata } from 'next'
import { ExhibitionsPage } from '../../src/pages'

export const metadata: Metadata = {
  title: 'Exhibitions & Press',
  description: 'Selected exhibitions, art workshops and press coverage from Ayaz Ekici’s practice.',
  alternates: { canonical: '/exhibitions' },
}

export default function Page() { return <ExhibitionsPage /> }
