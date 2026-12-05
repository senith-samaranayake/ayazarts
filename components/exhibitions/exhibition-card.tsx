import type { Exhibition } from "@/data/exhibitions";
import { cn } from "@/lib/format";

const COLORS = ["bg-blush", "bg-muted-blue", "bg-beige"];

export function ExhibitionCard({ exhibition, index }: { exhibition: Exhibition; index: number }) {
  const dateLabel = exhibition.date.includes("[confirm]") ? "Date to be confirmed" : exhibition.date;

  return (
    <li className={cn("flex flex-col gap-5 rounded-[2rem] p-8 md:p-10", COLORS[index % COLORS.length])}>
      <p className="font-display text-3xl font-semibold text-primary">{dateLabel}</p>
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-2xl leading-snug font-medium">{exhibition.title}</h2>
        {exhibition.role && <p className="font-label text-sm font-semibold">{exhibition.role}</p>}
        <p className="text-base text-muted-foreground">{exhibition.venue}</p>
      </div>
      <p className="text-base leading-relaxed">{exhibition.description}</p>
      <a
        href={exhibition.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex min-h-11 w-fit items-center font-label text-sm font-semibold text-primary underline-offset-4 hover:underline"
      >
        {exhibition.linkLabel}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    </li>
  );
}
