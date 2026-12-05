import type { Skill } from "@/data/artist";
import { cn } from "@/lib/format";

const FILL_COLORS = ["bg-coral", "bg-primary", "bg-muted-blue", "bg-beige"];

type SkillMetersProps = {
  skills: readonly Skill[];
};

export function SkillMeters({ skills }: SkillMetersProps) {
  return (
    <ul className="flex flex-col gap-6">
      {skills.map((skill, index) => (
        <li key={skill.name} className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-display text-xl font-medium">
              {skill.name}
              {skill.note && <span className="ml-2 font-sans text-sm font-normal text-muted-foreground">{skill.note}</span>}
            </span>
            <span className="font-label text-sm font-semibold text-muted-foreground">{skill.level}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={skill.name}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={skill.level}
            className="h-5 overflow-hidden rounded-full border-2 border-border bg-surface p-0.5"
          >
            <div
              className={cn("h-full rounded-full", FILL_COLORS[index % FILL_COLORS.length])}
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
