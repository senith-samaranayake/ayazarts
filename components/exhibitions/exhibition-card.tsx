import type { Exhibition } from "@/data/exhibitions";

export function exhibitionDateLabel(date: string): string {
  return date.includes("[confirm]") ? "Date to be confirmed" : date;
}

export function ExhibitionCard({ exhibition }: { exhibition: Exhibition }) {
  return (
    <article className="grid gap-6 rounded-[2rem] bg-card p-8 md:grid-cols-12 md:items-center md:gap-8">
      <p className="font-display text-5xl leading-none font-extrabold md:col-span-2">{exhibition.year ?? "—"}</p>

      <div className="flex flex-col gap-2 md:col-span-6">
        <h2 className="font-display text-2xl font-bold">{exhibition.title}</h2>
        {exhibition.role && <p className="text-sm font-semibold">{exhibition.role}</p>}
        <p className="text-base leading-relaxed text-muted-foreground">{exhibition.description}</p>
      </div>

      <div className="flex flex-col gap-3 md:col-span-4 md:items-end md:text-right">
        <p className="text-sm font-semibold">{exhibitionDateLabel(exhibition.date)}</p>
        <p className="text-base">{exhibition.venue}</p>
        <a
          href={exhibition.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          {exhibition.linkLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
