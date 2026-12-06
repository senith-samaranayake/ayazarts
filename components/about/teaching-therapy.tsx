import { artist } from "@/data/artist";

const CARDS = [artist.artTeaching, artist.artTherapy];

export function TeachingTherapy() {
  return (
    <section aria-labelledby="teaching-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <h2 id="teaching-title" className="mb-12 font-display text-4xl font-bold md:text-6xl">
        Teaching and <span className="bg-accent px-2">healing</span>
      </h2>
      <ul className="grid gap-6 md:grid-cols-2">
        {CARDS.map((card, index) => (
          <li key={card.title} className={index === 0 ? "rounded-[2rem] bg-card p-8 md:p-10" : "rounded-[2rem] bg-surface p-8 md:p-10"}>
            <article className="flex flex-col gap-5">
              <h3 className="font-display text-3xl font-bold">{card.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{card.body}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
