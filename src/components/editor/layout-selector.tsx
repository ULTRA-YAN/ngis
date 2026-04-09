"use client";

import { cn } from "@/lib/utils";
import type { LayoutMode } from "@/types/blocks";

interface LayoutSelectorProps {
  layout: LayoutMode;
  onChange: (layout: LayoutMode) => void;
}

export default function LayoutSelector({ layout, onChange }: LayoutSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        onClick={() => onChange("two-column")}
        className={cn(
          "rounded-lg border-2 p-3 text-center transition-all",
          layout === "two-column"
            ? "border-[var(--accent)] bg-[var(--accent)]/5"
            : "border-[var(--card-border)] hover:border-[var(--muted)]"
        )}
      >
        {/* Two-column schematic */}
        <div className="flex gap-2 mb-1.5 mx-auto w-fit">
          <div className="h-8 w-6 rounded bg-[var(--muted)]/30" />
          <div className="space-y-1">
            <div className="h-2 w-10 rounded bg-[var(--muted)]/30" />
            <div className="h-1.5 w-8 rounded bg-[var(--muted)]/20" />
            <div className="h-1.5 w-12 rounded bg-[var(--muted)]/20" />
          </div>
        </div>
        <span className="text-[10px] font-medium">Two Column</span>
      </button>

      <button
        onClick={() => onChange("single-column")}
        className={cn(
          "rounded-lg border-2 p-3 text-center transition-all",
          layout === "single-column"
            ? "border-[var(--accent)] bg-[var(--accent)]/5"
            : "border-[var(--card-border)] hover:border-[var(--muted)]"
        )}
      >
        {/* Single-column schematic */}
        <div className="space-y-1 mb-1.5 mx-auto w-fit">
          <div className="h-2 w-12 rounded bg-[var(--muted)]/30 mx-auto" />
          <div className="h-1.5 w-10 rounded bg-[var(--muted)]/20 mx-auto" />
          <div className="h-px w-8 bg-[var(--muted)]/30 mx-auto my-1" />
          <div className="h-1.5 w-14 rounded bg-[var(--muted)]/20 mx-auto" />
        </div>
        <span className="text-[10px] font-medium">Single Column</span>
      </button>
    </div>
  );
}
