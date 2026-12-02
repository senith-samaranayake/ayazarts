"use client";

import { useLayoutEffect, useRef } from "react";
import type { TimelineEntry } from "@/data/timeline";
import { gsap } from "@/lib/gsap";
import { EASE_OUT, motionAllowed } from "@/lib/motion";

type TimelineProps = {
  entries: TimelineEntry[];
};

const KIND_LABELS: Record<TimelineEntry["kind"], string> = {
  education: "Education",
  career: "Career",
};

export function Timeline({ entries }: TimelineProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !motionAllowed()) return;

    const ctx = gsap.context(() => {
      gsap.from(".timeline-line", {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: { trigger: root, start: "top 70%", end: "bottom 70%", scrub: true },
      });
      gsap.from(".timeline-item", {
        opacity: 0,
        y: 24,
        duration: 0.8,
        ease: EASE_OUT,
        stagger: 0.1,
        scrollTrigger: { trigger: root, start: "top 75%", once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative pl-9">
      <div aria-hidden="true" className="timeline-line absolute bottom-2 left-[0.4375rem] top-2 w-px origin-top bg-gold" />
      <ol className="space-y-12">
        {entries.map((entry) => (
          <li key={entry.id} className="timeline-item relative">
            <span aria-hidden="true" className="absolute -left-9 top-1.5 size-3.5 rounded-full border border-gold bg-paper" />
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {entry.period} · {KIND_LABELS[entry.kind]}
            </p>
            <h3 className="mt-2 font-display text-2xl text-ink">{entry.title}</h3>
            <p className="mt-1 text-muted">{entry.place}</p>
            {entry.note && <p className="mt-2 max-w-prose text-sm text-muted">{entry.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
