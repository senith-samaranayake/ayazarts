import Link from "next/link";
import { Sparkle } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { exhibitionsNewestFirst } from "@/data/exhibitions";
import { cn } from "@/lib/format";

const CARD_COLORS = ["bg-blush", "bg-muted-blue", "bg-beige"];

export function ExhibitionsTeaser() {
  const recent = exhibitionsNewestFirst().slice(0, 3);

  return (
    <section aria-labelledby="exhibitions-teaser-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-label text-sm font-medium tracking-[0.18em] text-muted-foreground uppercase">Exhibitions and press</p>
          <h2 id="exhibitions-teaser-title" className="font-display text-4xl leading-tight font-semibold md:text-6xl">
            Recent shows
          </h2>
        </div>
        <ButtonLink href="/exhibitions" variant="outline">
          All exhibitions and press
        </ButtonLink>
      </div>

      <ol className="grid gap-6 md:grid-cols-3">
        {recent.map((exhibition, index) => (
          <li
            key={exhibition.id}
            className={cn("relative flex flex-col gap-4 rounded-[2rem] p-8", CARD_COLORS[index % CARD_COLORS.length])}
          >
            <Sparkle className="absolute top-6 right-6 size-6 text-coral" />
            <p className="font-display text-4xl font-semibold text-primary">{exhibition.date}</p>
            <h3 className="font-display text-2xl leading-snug font-medium">{exhibition.title}</h3>
            <p className="text-base text-muted-foreground">{exhibition.venue}</p>
            <Link
              href={exhibition.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex min-h-11 items-center font-label text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              {exhibition.linkLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
