export type TimelineEntry = { years: string; title: string; detail: string; category: 'Education' | 'Experience' }

export const timeline: TimelineEntry[] = [
  { years: '2011–2012', title: 'Sculpture Education', detail: 'Atatürk University, Türkiye', category: 'Education' },
  { years: '2012–2015', title: 'Bachelor of Fine Arts', detail: 'Visual Arts, İnönü University, Malatya, Türkiye', category: 'Education' },
  { years: 'Mar 2016 – Mar 2017', title: 'Visual Arts Teacher', detail: 'Malatya Gökhan Ertan Vocational High School', category: 'Experience' },
  { years: '2017 onward [confirm end date]', title: 'Visual Arts Teacher & Art Workshop Founder', detail: 'Atatürk School, Şanlıurfa, Türkiye', category: 'Experience' },
  { years: '2021–2023', title: 'Associate Degree, Geriatric Care', detail: 'Anadolu University, Türkiye', category: 'Education' },
  { years: '2017–2018 · unverified', title: 'Graphic Design Specialist', detail: 'Stepping Stone Advertising, New York · Dates conflict with teaching history; hidden until confirmed.', category: 'Experience' },
]

export const showUnverified = false
