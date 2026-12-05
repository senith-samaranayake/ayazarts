import { BrushUnderline } from "@/components/illustrations/doodles";
import { CountUp } from "@/components/motion/count-up";
import { artist } from "@/data/artist";
import { cn } from "@/lib/format";

const CARD_COLORS = ["bg-blush", "bg-muted-blue", "bg-beige"];
const NUMBER_COLORS = ["text-coral", "text-primary", "text-foreground"];

export function StatsBand() {
  return (
    <section aria-label="Highlights" className="bg-surface py-20">
      <ul className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-3 md:px-8">
        {artist.stats.map((stat, index) => (
          <li
            key={stat.label}
            className={cn(
              "flex flex-col gap-4 rounded-[2rem] p-8 md:p-10",
              CARD_COLORS[index % CARD_COLORS.length],
            )}
          >
            <p className={cn("font-display text-7xl leading-none font-semibold md:text-8xl", NUMBER_COLORS[index % NUMBER_COLORS.length])}>
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <BrushUnderline className="h-3 w-24 text-primary" />
            <p className="text-lg leading-snug font-medium text-foreground">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
