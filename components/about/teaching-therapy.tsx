import { Blob, Squiggle } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

const CARDS = [
  { ...artist.artTeaching, color: "bg-muted-blue", accent: "text-primary" },
  { ...artist.artTherapy, color: "bg-beige", accent: "text-coral" },
] as const;

export function TeachingTherapy() {
  return (
    <section aria-labelledby="teaching-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <h2 id="teaching-title" className="sr-only">
        Teaching and art therapy
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        {CARDS.map((card) => (
          <article key={card.title} className={`relative overflow-hidden rounded-[2.5rem] p-10 md:p-14 ${card.color}`}>
            <Blob className={`pointer-events-none absolute -right-16 -bottom-16 w-64 opacity-60 ${card.accent}`} />
            <div className="relative flex flex-col gap-6">
              <h3 className="font-display text-4xl font-semibold">{card.title}</h3>
              <Squiggle className={`w-28 ${card.accent}`} />
              <p className="max-w-prose text-lg leading-relaxed">{card.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
