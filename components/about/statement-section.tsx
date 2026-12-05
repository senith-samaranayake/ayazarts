import { Sparkle } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

export function StatementSection() {
  const [lead, ...rest] = artist.statement;

  return (
    <section aria-labelledby="statement-title" className="bg-blush py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex items-start gap-4">
          <Sparkle className="mt-3 size-8 shrink-0 text-coral" />
          <h2 id="statement-title" className="sr-only">
            Artist statement
          </h2>
          <p className="font-display text-3xl leading-tight font-medium text-balance md:text-5xl">{lead}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {rest.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-lg leading-relaxed text-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
