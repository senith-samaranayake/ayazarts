import type { Metadata } from 'next'
import { ResumePage } from '../../src/pages'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Education, experience, exhibitions and skills of Ayaz Ekici, visual arts teacher and fine artist.',
  alternates: { canonical: '/resume' },
}

export default function Page() { return <ResumePage /> }
