type DoodleProps = { className?: string };

const PETAL_ANGLES = [0, 72, 144, 216, 288];

export function Flower({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        {PETAL_ANGLES.map((angle) => (
          <ellipse key={angle} cx="60" cy="34" rx="16" ry="24" transform={`rotate(${angle} 60 60)`} />
        ))}
      </g>
      <circle cx="60" cy="60" r="12" fill="var(--background)" />
      <path d="M60 84 C57 96 63 106 60 118" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Cloud({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 160 100" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <circle cx="50" cy="60" r="28" />
        <circle cx="90" cy="46" r="36" />
        <circle cx="125" cy="66" r="24" />
        <rect x="22" y="60" width="127" height="28" rx="14" />
      </g>
    </svg>
  );
}

export function Sparkle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M50 0 C55 38 62 45 100 50 C62 55 55 62 50 100 C45 62 38 55 0 50 C38 45 45 38 50 0 Z"
      />
    </svg>
  );
}

export function Blob({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M44 32 C92 -4 170 18 184 84 C198 150 150 196 92 186 C34 176 -6 128 16 80 C24 62 32 42 44 32 Z"
      />
    </svg>
  );
}

export function Squiggle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 112 24" className={className} aria-hidden="true" focusable="false">
      <path
        d="M2 12 C14 0, 26 24, 38 12 S62 0, 74 12 S98 24, 110 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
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

export function BrushUnderline({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 16" preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      <path d="M4 10 C50 2, 120 14, 196 6" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function LoopCircle({ className }: DoodleProps) {
  return (
    <svg viewBox="0 0 200 100" className={className} aria-hidden="true" focusable="false">
      <path
        d="M100 6 C160 2, 196 30, 190 56 C184 92, 110 98, 66 92 C20 86, 4 60, 12 36 C20 10, 70 4, 110 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
