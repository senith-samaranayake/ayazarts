import type { ArtworkStatus } from "@/data/artworks";
import { cn } from "@/lib/format";
import { statusLabel } from "@/lib/artwork";

const STATUS_CLASSES: Record<ArtworkStatus, string> = {
  available: "border-accent/50 text-accent",
  reserved: "border-gold text-ink",
  sold: "border-ink bg-ink text-paper",
};

export function StatusBadge({ status, className }: { status: ArtworkStatus; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.12em]",
        STATUS_CLASSES[status],
        className,
      )}
    >
      {statusLabel(status)}
    </span>
  );
}
