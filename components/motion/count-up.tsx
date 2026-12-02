"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { motionAllowed } from "@/lib/motion";

type CountUpProps = {
  to: number;
  suffix?: string;
};

// The real number is server-rendered, so it reads correctly without JavaScript or reduced motion.
export function CountUp({ to, suffix = "" }: CountUpProps) {
  const valueRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const element = valueRef.current;
    if (!element || !motionAllowed()) return;

    const counter = { value: 0 };
    element.textContent = "0";

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: element,
        start: "top 90%",
        once: true,
        onEnter: () =>
          gsap.to(counter, {
            value: to,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              element.textContent = String(Math.round(counter.value));
            },
          }),
      });
    }, element);

    return () => ctx.revert();
  }, [to]);

  return (
    <span className="font-display text-5xl tabular-nums text-ink md:text-6xl">
      <span ref={valueRef}>{to}</span>
      {suffix}
    </span>
  );
}
