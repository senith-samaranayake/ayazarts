import { SectionHeading } from "@/components/section-heading";
import { visibleTimeline } from "@/data/timeline";
import { cn } from "@/lib/format";

const KIND_LABELS = { education: "Education", career: "Career" } as const;
const KIND_STYLES = { education: "bg-muted-blue text-primary", career: "bg-beige text-foreground" } as const;

export function ExperienceSection() {
  const entries = visibleTimeline();

  return (
    <section aria-labelledby="experience-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHeading index="02" eyebrow="Path" title="Education and experience" id="experience-title" />

      <ol className="mt-14 grid gap-x-12 md:grid-cols-2">
        {entries.map((entry) => (
          <li key={entry.id} className="flex flex-col gap-3 border-t-2 border-border py-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-label text-sm font-semibold text-muted-foreground">{entry.period}</span>
              <span
                className={cn(
                  "rounded-full px-3 py-1 font-label text-xs font-bold tracking-wider uppercase",
                  KIND_STYLES[entry.kind],
                )}
              >
                {KIND_LABELS[entry.kind]}
              </span>
            </div>
            <h3 className="font-display text-2xl leading-snug font-medium">{entry.title}</h3>
            <p className="text-base text-muted-foreground">{entry.place}</p>
            {entry.note && <p className="text-base leading-relaxed">{entry.note}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}
