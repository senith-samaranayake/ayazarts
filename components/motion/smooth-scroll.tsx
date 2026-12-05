"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DESKTOP_MOTION_QUERY } from "@/lib/motion";

export function SmoothScroll() {
  useEffect(() => {
    // Touch devices and reduced-motion users keep native scrolling.
    if (!window.matchMedia(DESKTOP_MOTION_QUERY).matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
