"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-12 items-center rounded-full border-2 border-primary px-6 font-label text-sm font-semibold text-primary hover:bg-blush print:hidden"
    >
      Print or save as PDF
    </button>
  );
}
