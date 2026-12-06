import { gsap, ScrollTrigger } from "@/lib/gsap";

export const MOTION_OK_QUERY = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
export const LIGHT_TOUCH_QUERY = "(pointer: coarse) and (max-width: 767px)";

export const EASE_OUT = "power3.out";

export function motionAllowed(): boolean {
  return typeof window !== "undefined" && window.matchMedia(MOTION_OK_QUERY).matches;
}

export { gsap, ScrollTrigger };
