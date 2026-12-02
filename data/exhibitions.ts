export type Exhibition = {
  id: string;
  title: string;
  role?: string;
  /** Display date. Use "[confirm]" where the date is not verified yet. */
  date: string;
  year?: number;
  venue: string;
  description: string;
  href: string;
  linkLabel: string;
};

export const exhibitions: Exhibition[] = [
  {
    id: "teachers-day-2018",
    title: "Teachers’ Day joint art exhibition",
    role: "Coordinator",
    date: "Nov 2018",
    year: 2018,
    venue: "Şanlıurfa, Türkiye",
    description: "A joint art exhibition for Teachers’ Day, coordinated by Ayaz Ekici.",
    href: "https://urfaataturk.meb.k12.tr/icerikler/ayaz-hocadan-sergi_5946995.html",
    linkLabel: "Open source",
  },
  {
    id: "gobekli-tepe-2019",
    title: "Göbekli Tepe themed group exhibition",
    date: "Apr 2019",
    year: 2019,
    venue: "Atatürk School, Şanlıurfa, Türkiye",
    description: "A group exhibition for National Sovereignty and Children’s Day, themed on Göbekli Tepe.",
    href: "https://urfaataturk.meb.k12.tr/icerikler/23-nisan-ulusal-egemenlik-ve-cocuk-bayrami-kutlamalari_7225682.html",
    linkLabel: "Open source",
  },
  {
    id: "victory-day-2018",
    title: "Painting workshop and exhibition",
    date: "Jul 2018",
    year: 2018,
    venue: "Şanlıurfa, Türkiye",
    description: "A painting workshop and exhibition held for Victory Day.",
    href: "https://ilkha.com/kultur/sanliurfada-15-temmuz-darbe-girisimi-konulu-resim-calistayi-53414",
    linkLabel: "Open source",
  },
  {
    id: "virtual-2021",
    title: "Virtual Arts Exhibition",
    date: "2021",
    year: 2021,
    venue: "Online virtual gallery",
    description: "A virtual art exhibition held during the COVID period.",
    href: "https://www.artsteps.com/view/606f367517ca3d8b49aab191",
    linkLabel: "Enter virtual gallery",
  },
  {
    id: "yesilay-sanliurfa",
    title: "Art talk and photography exhibition",
    date: "[confirm]",
    venue: "Yeşilay Şanlıurfa Branch, Türkiye",
    description: "An art talk and photography exhibition with the Yeşilay Şanlıurfa Branch.",
    href: "https://www.gaphaberleri.com/mobil/haber/32229/yesilay-sanliurfa-subesinden-sanat-soylesisi-ve-fotograf-sergisi.html",
    linkLabel: "Open source",
  },
];

/** Most recent first. Undated entries sort last. */
export function exhibitionsNewestFirst(): Exhibition[] {
  return [...exhibitions].sort((a, b) => (b.year ?? 0) - (a.year ?? 0));
}
