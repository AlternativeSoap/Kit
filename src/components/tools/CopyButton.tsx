"use client";

import { useState } from "react";
import { copyText } from "@/lib/clipboard";

export function CopyButton({
  value,
  label,
  copiedLabel,
}: {
  value: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  const empty = !value.trim();

  return (
    <>
      <button
        type="button"
        disabled={empty}
        onClick={async () => {
          if (empty) return;
          const ok = await copyText(value);
          if (!ok) return;
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        }}
        className="kit-touch-target inline-flex items-center justify-center rounded-[8px] border border-border px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-background hover:text-foreground disabled:pointer-events-none disabled:opacity-40 sm:px-2.5 sm:py-1"
      >
        {copied ? copiedLabel : label}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? copiedLabel : ""}
      </span>
    </>
  );
}
