"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";

type ClipRevealProps = {
  children: ReactNode;
  className?: string;
};

export function ClipReveal({ children, className }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || !motionAllowed()) return;

    const ctx = gsap.context(() => {
      gsap.from(element, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.3,
        ease: "expo.out",
        scrollTrigger: { trigger: element, start: "top 85%", once: true },
      });
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
