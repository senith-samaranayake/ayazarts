import { BrushStroke, GeometricMark } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

const CARDS = [
  { ...artist.artTeaching, color: "bg-primary text-primary-foreground", accent: "text-coral" },
  { ...artist.artTherapy, color: "bg-beige text-foreground", accent: "text-primary" },
] as const;

export function TeachingTherapy() {
  return (
    <section aria-labelledby="teaching-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <h2 id="teaching-title" className="sr-only">
        Teaching and art therapy
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        {CARDS.map((card) => (
          <article key={card.title} className={`relative overflow-hidden p-10 md:p-14 ${card.color}`}>
            <BrushStroke className={`pointer-events-none absolute -right-10 -bottom-10 h-40 w-80 opacity-15 ${card.accent}`} />
            <div className="relative flex flex-col gap-6">
              <GeometricMark className={`size-12 ${card.accent}`} />
              <h3 className="font-display text-5xl leading-none font-extrabold uppercase">{card.title}</h3>
              <p className="max-w-prose text-lg leading-relaxed">{card.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
