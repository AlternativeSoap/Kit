"use client";

import { secondaryBtnClass } from "@/components/tools/ui";

type Dir = "up" | "down" | "left" | "right";

/** On-screen direction pad for phones when keyboard controls are awkward. */
export function DPad({
  onDir,
  className = "",
}: {
  onDir: (dir: Dir) => void;
  className?: string;
}) {
  return (
    <div
      className={`mx-auto grid w-44 grid-cols-3 gap-2 ${className}`}
      role="group"
      aria-label="Direction pad"
    >
      <span />
      <Pad label="▲" onPress={() => onDir("up")} />
      <span />
      <Pad label="◀" onPress={() => onDir("left")} />
      <Pad label="▼" onPress={() => onDir("down")} />
      <Pad label="▶" onPress={() => onDir("right")} />
    </div>
  );
}

function Pad({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <button
      type="button"
      className={`${secondaryBtnClass} px-0 py-3 text-base`}
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault();
        onPress();
      }}
    >
      {label}
    </button>
  );
}
