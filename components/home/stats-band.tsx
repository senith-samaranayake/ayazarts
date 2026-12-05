import { CountUp } from "@/components/motion/count-up";
import { artist } from "@/data/artist";

export function StatsBand() {
  return (
    <section aria-label="Highlights" className="border-y border-border bg-surface">
      <ul className="mx-auto grid max-w-7xl divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {artist.stats.map((stat) => (
          <li key={stat.label} className="flex flex-col gap-3 px-5 py-14 md:px-10 md:py-20">
            <p className="font-display text-[clamp(5.5rem,13vw,9.5rem)] leading-[0.8] font-extrabold text-primary">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="font-label text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              {stat.label}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
