"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { LIGHT_TOUCH_QUERY, MOTION_OK_QUERY } from "@/lib/motion";

export function SmoothScroll() {
  useEffect(() => {
    const motionAllowed = window.matchMedia(MOTION_OK_QUERY).matches;
    const lightTouch = window.matchMedia(LIGHT_TOUCH_QUERY).matches;
    if (!motionAllowed || lightTouch) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
