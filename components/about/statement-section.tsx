import { GeometricMark } from "@/components/illustrations/doodles";
import { artist } from "@/data/artist";

export function StatementSection() {
  const [lead, ...rest] = artist.statement;

  return (
    <section aria-labelledby="statement-title" className="border-y border-border bg-surface py-24">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <div className="flex items-start gap-5">
          <GeometricMark className="mt-2 size-10 shrink-0 text-coral" />
          <h2 id="statement-title" className="sr-only">
            Artist statement
          </h2>
          <p className="font-display text-4xl leading-[0.95] font-bold text-balance uppercase md:text-6xl">{lead}</p>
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
