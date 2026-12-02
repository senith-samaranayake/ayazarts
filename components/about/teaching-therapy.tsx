import { artist } from "@/data/artist";

export function TeachingAndTherapy() {
  const blocks = [artist.artTeaching, artist.artTherapy];

  return (
    <section aria-label="Teaching and art therapy" className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-8">
        {blocks.map((block) => (
          <article key={block.title}>
            <h2 className="font-display text-4xl text-ink md:text-5xl">{block.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{block.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
