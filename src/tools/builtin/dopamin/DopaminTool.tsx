"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

const STORAGE_KEY = "kit-dopamin-v1";

type UpgradeId = "cursor" | "hand" | "farm" | "lab" | "factory";

type UpgradeDef = {
  id: UpgradeId;
  nameEn: string;
  nameDa: string;
  hintEn: string;
  hintDa: string;
  baseCost: number;
  /** Points per second each owned copy adds. */
  cps: number;
  /** Extra points per click each owned copy adds. */
  clickBonus: number;
};

const UPGRADES: UpgradeDef[] = [
  {
    id: "cursor",
    nameEn: "Faster finger",
    nameDa: "Hurtigere finger",
    hintEn: "+0.1 per click",
    hintDa: "+0.1 per klik",
    baseCost: 15,
    cps: 0,
    clickBonus: 0.1,
  },
  {
    id: "hand",
    nameEn: "Helper",
    nameDa: "Hjælper",
    hintEn: "+0.2 / sec",
    hintDa: "+0.2 / sek",
    baseCost: 50,
    cps: 0.2,
    clickBonus: 0,
  },
  {
    id: "farm",
    nameEn: "Mini farm",
    nameDa: "Minifarm",
    hintEn: "+1.2 / sec",
    hintDa: "+1.2 / sek",
    baseCost: 250,
    cps: 1.2,
    clickBonus: 0,
  },
  {
    id: "lab",
    nameEn: "Snack lab",
    nameDa: "Snack-lab",
    hintEn: "+6 / sec",
    hintDa: "+6 / sek",
    baseCost: 1400,
    cps: 6,
    clickBonus: 0,
  },
  {
    id: "factory",
    nameEn: "Dopamine plant",
    nameDa: "Dopaminfabrik",
    hintEn: "+28 / sec",
    hintDa: "+28 / sek",
    baseCost: 7500,
    cps: 28,
    clickBonus: 0,
  },
];

type SaveState = {
  points: number;
  total: number;
  owned: Record<UpgradeId, number>;
};

type Floater = { id: number; amount: number; x: number; y: number };

function emptyOwned(): Record<UpgradeId, number> {
  return { cursor: 0, hand: 0, farm: 0, lab: 0, factory: 0 };
}

function costOf(def: UpgradeDef, owned: number) {
  return Math.floor(def.baseCost * Math.pow(1.15, owned));
}

function formatNum(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 10_000) return `${(n / 1000).toFixed(1)}k`;
  if (n >= 1000) return `${(n / 1000).toFixed(2)}k`;
  if (n >= 100) return n.toFixed(0);
  if (n >= 10) return n.toFixed(1);
  return n.toFixed(2);
}

function loadSave(): SaveState {
  if (typeof window === "undefined") {
    return { points: 0, total: 0, owned: emptyOwned() };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { points: 0, total: 0, owned: emptyOwned() };
    const parsed = JSON.parse(raw) as Partial<SaveState>;
    const owned = emptyOwned();
    for (const u of UPGRADES) {
      const n = Number(parsed.owned?.[u.id]);
      owned[u.id] = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
    }
    const points = Number(parsed.points);
    const total = Number(parsed.total);
    return {
      points: Number.isFinite(points) && points > 0 ? points : 0,
      total: Number.isFinite(total) && total > 0 ? total : 0,
      owned,
    };
  } catch {
    return { points: 0, total: 0, owned: emptyOwned() };
  }
}

export function DopaminTool() {
  const { locale } = useLanguage();
  const da = locale === "da";

  const [points, setPoints] = useState(0);
  const [total, setTotal] = useState(0);
  const [owned, setOwned] = useState<Record<UpgradeId, number>>(emptyOwned);
  const [ready, setReady] = useState(false);
  const [pulse, setPulse] = useState(0);
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const floaterId = useRef(0);
  const pointsRef = useRef(0);
  const ownedRef = useRef(owned);
  const clickAreaRef = useRef<HTMLButtonElement | null>(null);

  pointsRef.current = points;
  ownedRef.current = owned;

  const cps = useMemo(
    () => UPGRADES.reduce((sum, u) => sum + u.cps * owned[u.id], 0),
    [owned],
  );
  const clickPower = useMemo(
    () =>
      1 + UPGRADES.reduce((sum, u) => sum + u.clickBonus * owned[u.id], 0),
    [owned],
  );

  useEffect(() => {
    const save = loadSave();
    setPoints(save.points);
    setTotal(save.total);
    setOwned(save.owned);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ points, total, owned } satisfies SaveState),
    );
  }, [points, total, owned, ready]);

  useEffect(() => {
    if (!ready || cps <= 0) return;
    const id = window.setInterval(() => {
      const gain = cps / 10;
      setPoints((p) => p + gain);
      setTotal((t) => t + gain);
    }, 100);
    return () => window.clearInterval(id);
  }, [cps, ready]);

  const spawnFloater = useCallback((amount: number, clientX?: number, clientY?: number) => {
    const btn = clickAreaRef.current;
    let x = 50;
    let y = 42;
    if (btn && clientX != null && clientY != null) {
      const r = btn.getBoundingClientRect();
      x = ((clientX - r.left) / r.width) * 100;
      y = ((clientY - r.top) / r.height) * 100;
    } else {
      x = 40 + Math.random() * 20;
      y = 35 + Math.random() * 20;
    }
    const id = ++floaterId.current;
    setFloaters((list) => [...list.slice(-12), { id, amount, x, y }]);
    window.setTimeout(() => {
      setFloaters((list) => list.filter((f) => f.id !== id));
    }, 700);
  }, []);

  const click = useCallback(
    (clientX?: number, clientY?: number) => {
      const gain = clickPower;
      setPoints((p) => p + gain);
      setTotal((t) => t + gain);
      setPulse((n) => n + 1);
      spawnFloater(gain, clientX, clientY);
    },
    [clickPower, spawnFloater],
  );

  const buy = useCallback((id: UpgradeId) => {
    const def = UPGRADES.find((u) => u.id === id);
    if (!def) return;
    const price = costOf(def, ownedRef.current[id]);
    if (pointsRef.current < price) return;
    setPoints((p) => p - price);
    setOwned((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  }, []);

  const reset = useCallback(() => {
    const ok = window.confirm(
      da
        ? "Nulstil fremskridt? Det kan ikke fortrydes."
        : "Reset progress? This cannot be undone.",
    );
    if (!ok) return;
    setPoints(0);
    setTotal(0);
    setOwned(emptyOwned());
    window.localStorage.removeItem(STORAGE_KEY);
  }, [da]);

  return (
    <div className="kit-tool mx-auto max-w-lg space-y-5">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Klik for point, køb opgraderinger, og se tallet stige af sig selv. Fremskridt gemmes i denne browser."
          : "Click for points, buy upgrades, and watch the number rise on its own. Progress is saved in this browser."}
      </p>

      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">
            {formatNum(points)}
          </p>
          <p className="mt-1 text-sm text-muted">
            {formatNum(cps)}/{da ? "sek" : "sec"} · {formatNum(clickPower)}{" "}
            {da ? "per klik" : "per click"}
          </p>
          <p className="text-xs text-muted">
            {da ? "I alt samlet" : "Lifetime earned"}: {formatNum(total)}
          </p>
        </div>
        <button type="button" className={secondaryBtnClass} onClick={reset}>
          {da ? "Nulstil" : "Reset"}
        </button>
      </div>

      <div className="relative">
        <button
          ref={clickAreaRef}
          type="button"
          className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-[16px] border border-border bg-accent-soft transition-transform duration-100 active:scale-[0.98] sm:h-44"
          onPointerDown={(e) => {
            e.preventDefault();
            click(e.clientX, e.clientY);
          }}
          aria-label={da ? "Klik for point" : "Click for points"}
        >
          <span
            key={pulse}
            className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-accent text-2xl font-semibold text-on-accent shadow-[0_8px_24px_color-mix(in_srgb,var(--accent)_35%,transparent)] transition-transform duration-150"
            style={{
              transform: pulse ? "scale(1.08)" : "scale(1)",
            }}
          >
            +
          </span>
          {floaters.map((f) => (
            <span
              key={f.id}
              className="kit-dopamine-float pointer-events-none absolute text-sm font-semibold text-accent"
              style={{ left: `${f.x}%`, top: `${f.y}%` }}
            >
              +{formatNum(f.amount)}
            </span>
          ))}
        </button>
      </div>

      <ul className="space-y-2">
        {UPGRADES.map((u) => {
          const count = owned[u.id];
          const price = costOf(u, count);
          const canBuy = points >= price;
          return (
            <li key={u.id}>
              <button
                type="button"
                disabled={!canBuy}
                onClick={() => buy(u.id)}
                className={`${secondaryBtnClass} flex w-full items-center justify-between gap-3 px-3.5 text-left disabled:opacity-40`}
              >
                <span>
                  <span className="block text-sm font-medium text-foreground">
                    {da ? u.nameDa : u.nameEn}
                    {count > 0 ? (
                      <span className="text-muted"> ×{count}</span>
                    ) : null}
                  </span>
                  <span className="block text-xs text-muted">
                    {da ? u.hintDa : u.hintEn}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-sm font-medium text-foreground">
                  {formatNum(price)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
