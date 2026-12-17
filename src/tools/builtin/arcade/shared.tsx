"use client";

import type { ReactNode } from "react";
import { primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";

export type GameBack = { onBack: () => void };

export function GameShell({
  title,
  hint,
  banner,
  onNew,
  onBack,
  newLabel,
  backLabel,
  children,
  footer,
}: {
  title: string;
  hint: string;
  banner?: string | null;
  onNew: () => void;
  onBack: () => void;
  newLabel: string;
  backLabel: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">{hint}</p>
        </div>
        <div className="kit-h-scroll w-full sm:w-auto">
          <button type="button" className={secondaryBtnClass} onClick={onBack}>
            {backLabel}
          </button>
          <button type="button" className={primaryBtnClass} onClick={onNew}>
            {newLabel}
          </button>
        </div>
      </div>
      {banner ? (
        <p
          role="status"
          className="rounded-[10px] border border-border bg-accent-soft px-3 py-2 text-sm font-medium text-foreground"
        >
          {banner}
        </p>
      ) : null}
      {children}
      {footer}
    </div>
  );
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export function cellBtn(active: boolean, extra = ""): string {
  return [
    "kit-touch-target flex items-center justify-center rounded-[8px] border text-sm font-medium transition-[transform,background-color,border-color] duration-100 active:scale-[0.97]",
    active
      ? "border-accent bg-accent text-on-accent"
      : "border-border bg-surface text-foreground hover:bg-overlay",
    extra,
  ]
    .filter(Boolean)
    .join(" ");
}

export function readCssVar(name: string, fallback: string) {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  return v || fallback;
}
