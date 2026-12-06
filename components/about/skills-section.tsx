import { artist } from "@/data/artist";

export function SkillsSection() {
  return (
    <section aria-labelledby="skills-title" className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <div className="grid gap-12 lg:grid-cols-12">
        <h2 id="skills-title" className="font-display text-4xl font-bold lg:col-span-4">
          Skills and languages
        </h2>
        <ul className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
          {artist.skills.map((skill) => (
            <li key={skill.name} className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-lg font-semibold">{skill.name}</span>
                <span className="text-sm text-muted-foreground">{skill.note ?? `${skill.level}%`}</span>
              </div>
              <div
                role="progressbar"
                aria-label={skill.name}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.level}
                className="h-3 overflow-hidden rounded-full bg-muted"
              >
                <div className="h-full rounded-full bg-primary" style={{ width: `${skill.level}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
