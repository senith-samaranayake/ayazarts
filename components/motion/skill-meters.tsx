"use client";

import { useLayoutEffect, useRef } from "react";
import type { Skill } from "@/data/artist";
import { gsap } from "@/lib/gsap";
import { EASE_OUT, motionAllowed } from "@/lib/motion";

type SkillMetersProps = {
  skills: readonly Skill[];
};

export function SkillMeters({ skills }: SkillMetersProps) {
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !motionAllowed()) return;

    const ctx = gsap.context(() => {
      gsap.from(".skill-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: EASE_OUT,
        stagger: 0.08,
        scrollTrigger: { trigger: list, start: "top 80%", once: true },
      });
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <ul ref={listRef} className="grid gap-8 md:grid-cols-2">
      {skills.map((skill) => (
        <li key={skill.name}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-medium text-ink">
              {skill.name}
              {skill.note && <span className="ml-2 text-sm font-normal text-muted">({skill.note})</span>}
            </span>
            <span className="tabular-nums text-muted">{skill.level}%</span>
          </div>
          <div
            role="meter"
            aria-label={skill.name}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={skill.level}
            aria-valuetext={`${skill.level}%`}
            className="mt-3 h-2 overflow-hidden rounded-full bg-line"
          >
            <div className="skill-fill h-full rounded-full bg-accent" style={{ width: `${skill.level}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
