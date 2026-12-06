import { type TimelineEntry, visibleTimeline } from "@/data/timeline";

function TimelineColumn({ title, entries }: { title: string; entries: TimelineEntry[] }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="font-display text-2xl font-bold">{title}</h3>
      <ol className="flex flex-col gap-8 border-l-2 border-border pl-6">
        {entries.map((entry) => (
          <li key={entry.id} className="relative flex flex-col gap-1">
            <span aria-hidden="true" className="absolute -left-8 top-1.5 size-3 rounded-full bg-accent" />
            <p className="text-sm font-semibold text-muted-foreground">{entry.period}</p>
            <p className="font-display text-xl font-bold">{entry.title}</p>
            <p className="text-base text-muted-foreground">{entry.place}</p>
            {entry.note && <p className="text-base">{entry.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceSection() {
  const entries = visibleTimeline();
  const education = entries.filter((entry) => entry.kind === "education");
  const career = entries.filter((entry) => entry.kind === "career");

  return (
    <section aria-labelledby="experience-title" className="bg-surface">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-24 md:grid-cols-2 md:px-8">
        <h2 id="experience-title" className="font-display text-4xl font-bold md:col-span-2 md:text-6xl">
          Education and experience
        </h2>
        <TimelineColumn title="Education" entries={education} />
        <TimelineColumn title="Career" entries={career} />
      </div>
    </section>
  );
}
