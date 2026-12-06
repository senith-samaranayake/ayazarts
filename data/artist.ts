export type Skill = {
  name: string;
  level: number;
  note?: string;
};

export type Social = {
  label: string;
  href: string;
};

export const artist = {
  name: "Ayaz Ekici",
  brand: "Ayaz Arts",
  tagline: "Professional Visual Arts Teacher, Painter, Sculptor & Event Organizer",
  subline: "Painter · Sculptor · Visual Arts Teacher",
  birthDate: "1987-09-09",
  birthplace: "Malatya, Türkiye",
  basedIn: "Abu Dhabi, UAE",
  availability: "Freelance, available",
  email: "info@ayazarts.com",
  phone: "+971 526 858 018",
  whatsappUrl: "https://wa.me/971526858018",
  website: "https://www.ayazarts.com",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/AyazE.arts" },
    { label: "Instagram", href: "https://www.instagram.com/ayaz.arts" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ayaz-ekici" },
  ] satisfies Social[],
  mediums: ["Acrylic", "Oil", "Mural", "Sculpture", "Graffiti"],
  skills: [
    { name: "Turkish", level: 100 },
    { name: "English", level: 90, note: "Certified B1 intermediate" },
    { name: "MS Word", level: 80 },
    { name: "MS PowerPoint", level: 80 },
    { name: "MS Excel", level: 75 },
    { name: "Photography", level: 55 },
  ] satisfies Skill[],
  stats: [
    { value: 7, suffix: "+", label: "Years teaching visual arts in schools" },
    { value: 7, suffix: "", label: "Solo and joint exhibitions organised" },
    { value: 2, suffix: "", label: "Countries: Türkiye and the UAE" },
  ],
  vision:
    "To become an established, well-known fine artist in the UAE region and contribute his art and soft skills to the positive growth of the community where he lives.",
  summary:
    "Visual arts teacher and fine artist working in acrylic, oil, mural and sculpture. Known for colour mixing and finding the best contrast. Based in Abu Dhabi, UAE.",
  bio: [
    "Ayaz Ekici was born in 1987 in Malatya, Türkiye, where he completed high school before studying art.",
    "In 2011 he enrolled at Atatürk University’s Faculty of Fine Arts in the Department of Sculpture. After a year he moved to İnönü University in Malatya to study Visual Arts, graduating in 2015 with a Bachelor of Fine Arts.",
    "From 2016 he taught visual arts at Malatya Gökhan Ertan Vocational High School. In 2017 he joined Atatürk School in Şanlıurfa, where he built an art workshop inside the school and organised an exhibition every year. Over seven years of teaching in primary, secondary and high schools, his students achieved top exam results and national-level success in art competitions.",
    "From 2021 to 2023 he completed an Associate Degree in Geriatric Care at Anadolu University and volunteered for 18 months in nursing homes and elderly care centres, exploring how art can support healing.",
    "In April 2023 he moved to Dubai to study English full-time at Es Dubai Language School. He now lives in Abu Dhabi, where he continues his painting, runs his own art workshop and prepares exhibitions in the UAE.",
  ],
  statement: [
    "I paint and sculpt because colour and form are the quickest way I know to make people look again. For over seven years I have taught visual arts in primary, secondary and high schools, and in every classroom I have tried to teach the lesson I try to live by: contrast tells the story.",
    "At Atatürk School in Şanlıurfa I built an art workshop inside the school and organised an exhibition every year, because students grow when their work is seen. My own practice asks the same question. How far can a few colours carry a mood? I work in acrylic, oil, mural and sculpture, and I keep returning to colour mixing, to the many shades of blue and to the purple that refuses to sit quietly.",
    "My training in geriatric care and my time volunteering in elderly care centres taught me that making art can help people heal. From Abu Dhabi, I want to grow into a fine artist known across the UAE, and to share my art and my teaching with the community around me.",
  ],
  artTeaching: {
    title: "Art and teaching",
    body: "Teaching is where Ayaz learned to explain colour and contrast in plain language. He built a school art workshop, organised an exhibition every year, and saw his students reach top exam results and national-level success in art competitions. He also organises events.",
  },
  artTherapy: {
    title: "Art therapy",
    body: "Alongside his painting, Ayaz studied Geriatric Care (Associate Degree, Anadolu University, 2021–2023). He volunteered for 18 months in nursing homes and elderly care centres, looking at how making art can help people heal.",
  },
} as const;
