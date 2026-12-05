import { useId } from "react";

type DoodleProps = { className?: string };

export function BrushStroke({ className }: DoodleProps) {
  const filterId = `rough-${useId().replace(/:/g, "")}`;

  return (
    <svg viewBox="0 0 400 120" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      <defs>
        <filter id={filterId} x="-5%" y="-25%" width="110%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.2" numOctaves="3" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <path
        fill="currentColor"
        filter={`url(#${filterId})`}
        d="M12 64 C80 24 170 92 250 50 C300 24 350 30 390 58 C352 96 290 84 228 100 C160 116 80 98 12 64 Z"
      />
    </svg>
  );
}

export function GeometricMark({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M4 88 A44 44 0 0 1 92 88 Z" />
      <rect x="62" y="6" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="7" />
    </svg>
  );
}

export function ArchSketch({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 240 220" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 204 H232" />
        <path d="M46 204 V122 A56 56 0 0 1 158 122 V204" />
        <path d="M80 204 V142 A22 22 0 0 1 124 142 V204" />
        <path d="M178 204 V64 L188 44 L198 64 V204" />
        <path d="M178 96 H198" />
        <path d="M178 128 H198" />
        <path d="M20 204 V176 A10 10 0 0 1 40 176" />
      </g>
    </svg>
  );
}

export function ArrowDoodle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden="true" focusable="false">
      <path d="M4 30 C30 8, 70 10, 100 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M88 18 L102 30 L86 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
