import { artist } from "@/data/artist";

export function StatsBand() {
  return (
    <section aria-label="Key facts" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <ul className="grid gap-6 md:grid-cols-3">
        {artist.stats.map((stat) => (
          <li key={stat.label} className="flex flex-col gap-3 rounded-[2rem] bg-card p-8">
            <p className="font-display text-7xl leading-none font-extrabold md:text-8xl">
              {stat.value}
              {stat.suffix}
            </p>
            <p className="text-base text-muted-foreground">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
