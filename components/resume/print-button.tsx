"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center rounded-sm border border-ink/30 px-5 text-sm font-medium text-ink hover:border-ink print:hidden"
    >
      Save as PDF
    </button>
  );
}
