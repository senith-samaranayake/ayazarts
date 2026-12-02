"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { EASE_OUT, motionAllowed } from "@/lib/motion";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
};

/** Fades and lifts every descendant marked with data-reveal, one after another, as the group scrolls into view. */
export function StaggerReveal({ children, className }: StaggerRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !motionAllowed()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 32,
        duration: 0.8,
        ease: EASE_OUT,
        stagger: 0.08,
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
