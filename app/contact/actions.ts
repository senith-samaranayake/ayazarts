'use server'

import { z } from 'zod'
import { artist } from '../../data/artist'

export type ContactActionState = {
  status: 'idle' | 'invalid' | 'prepared'
  mailto?: string
}

const contactSchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(10).max(2500),
})

function getText(formData: FormData, name: string) {
  const value = formData.get(name)
  return typeof value === 'string' ? value : ''
}

export async function prepareContactMessage(
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  if (getText(formData, 'website').trim()) return { status: 'idle' }

  const result = contactSchema.safeParse({
    name: getText(formData, 'name'),
    email: getText(formData, 'email'),
    message: getText(formData, 'message'),
  })

  if (!result.success) return { status: 'invalid' }

  const { name, email, message } = result.data
  const query = new URLSearchParams({
    subject: `Message from ${name}`,
    body: `${message}\n\nReply to: ${email}`,
  })

  return { status: 'prepared', mailto: `mailto:${artist.email}?${query.toString()}` }
}
