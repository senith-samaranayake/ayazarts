import Link from "next/link";
import { GeometricMark } from "@/components/illustrations/doodles";
import { ButtonLink } from "@/components/ui/button-link";
import { exhibitionsNewestFirst } from "@/data/exhibitions";
import { cn } from "@/lib/format";

const CARD_STYLES = ["bg-primary text-primary-foreground", "bg-card border border-border", "bg-beige"];

export function ExhibitionsTeaser() {
  const recent = exhibitionsNewestFirst().slice(0, 3);

  return (
    <section aria-labelledby="exhibitions-teaser-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <p className="font-label text-sm font-semibold tracking-[0.3em] text-muted-foreground uppercase">Exhibitions and press</p>
          <h2 id="exhibitions-teaser-title" className="font-display text-6xl leading-[0.9] font-extrabold uppercase md:text-8xl">
            Recent shows
          </h2>
        </div>
        <ButtonLink href="/exhibitions" variant="outline">
          All exhibitions and press
        </ButtonLink>
      </div>

      <ol className="grid gap-6 md:grid-cols-3">
        {recent.map((exhibition, index) => (
          <li key={exhibition.id} className={cn("relative flex flex-col gap-4 p-8", CARD_STYLES[index % CARD_STYLES.length])}>
            <GeometricMark className="absolute top-6 right-6 size-8 text-coral" />
            <p className="font-display text-5xl leading-none font-extrabold text-coral">{exhibition.date}</p>
            <h3 className="font-display text-3xl leading-none font-bold uppercase">{exhibition.title}</h3>
            <p className="text-base text-muted-foreground">{exhibition.venue}</p>
            <Link
              href={exhibition.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex min-h-11 items-center font-label text-sm font-semibold tracking-wide uppercase underline-offset-4 hover:underline"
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
