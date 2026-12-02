export type TimelineEntry = {
  id: string;
  kind: "education" | "career";
  period: string;
  title: string;
  place: string;
  note?: string;
  /** Unverified entries stay hidden until the client confirms them. */
  verified: boolean;
};

/** Flip to true only after the client has confirmed every unverified entry. */
export const SHOW_UNVERIFIED = false;

export const timeline: TimelineEntry[] = [
  {
    id: "sculpture-2011",
    kind: "education",
    period: "2011–2012",
    title: "Sculpture Education",
    place: "Atatürk University, Faculty of Fine Arts, Türkiye",
    verified: true,
  },
  {
    id: "bfa-2015",
    kind: "education",
    period: "2012–2015",
    title: "Bachelor of Fine Arts, Visual Arts",
    place: "İnönü University, Malatya, Türkiye",
    verified: true,
  },
  {
    id: "vocational-2016",
    kind: "career",
    period: "Mar 2016 – Mar 2017",
    title: "Visual Arts Teacher",
    place: "Malatya Gökhan Ertan Vocational High School, Türkiye",
    verified: true,
  },
  {
    id: "ataturk-school-2017",
    kind: "career",
    period: "2017 – [confirm]",
    title: "Visual Arts Teacher and Art Workshop Founder",
    place: "Atatürk School, Şanlıurfa, Türkiye",
    note: "Built an art workshop inside the school and organised an exhibition every year.",
    verified: true,
  },
  {
    id: "stepping-stone-2017",
    kind: "career",
    period: "2017–2018",
    title: "Graphic Design Specialist",
    place: "Stepping Stone Advertising, New York",
    note: "Conflicts with the Şanlıurfa teaching dates. Hidden until confirmed.",
    verified: false,
  },
  {
    id: "geriatric-care-2021",
    kind: "education",
    period: "2021–2023",
    title: "Associate Degree, Geriatric Care",
    place: "Anadolu University, Türkiye",
    verified: true,
  },
  {
    id: "volunteering-2021",
    kind: "career",
    period: "2021–2023",
    title: "Volunteer, elderly care",
    place: "Nursing homes and elderly care centres, 18 months",
    verified: true,
  },
  {
    id: "english-2023",
    kind: "education",
    period: "From Apr 2023",
    title: "Full-time English studies diploma",
    place: "Es Dubai Language School, Dubai, UAE",
    verified: true,
  },
  {
    id: "abu-dhabi-2023",
    kind: "career",
    period: "2023 – Present",
    title: "Painter and art workshop owner",
    place: "Abu Dhabi, UAE",
    note: "Continuing painting, running an art workshop and preparing exhibitions in the UAE.",
    verified: true,
  },
];

export function visibleTimeline(): TimelineEntry[] {
  return timeline.filter((entry) => entry.verified || SHOW_UNVERIFIED);
}
