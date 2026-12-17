"use client";

import { secondaryBtnClass } from "@/components/tools/ui";

/** Two large side buttons for Breakout / Pong on touch devices. */
export function SidePad({
  leftLabel,
  rightLabel,
  onLeft,
  onRight,
}: {
  leftLabel: string;
  rightLabel: string;
  onLeft: () => void;
  onRight: () => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:hidden">
      <button
        type="button"
        className={`${secondaryBtnClass} py-4 text-base`}
        onPointerDown={(e) => {
          e.preventDefault();
          onLeft();
        }}
      >
        {leftLabel}
      </button>
      <button
        type="button"
        className={`${secondaryBtnClass} py-4 text-base`}
        onPointerDown={(e) => {
          e.preventDefault();
          onRight();
        }}
      >
        {rightLabel}
      </button>
    </div>
  );
}
