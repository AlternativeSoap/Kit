"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Field,
  KitInput,
  pickerRowActiveClass,
  pickerRowClass,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ToolPrefill } from "@/tools/prefill";
import {
  STACK_POLICY_LABEL,
  STACK_SYSTEM_DA,
  STACK_SYSTEM_EN,
  UN_ENTRIES,
  formatUn,
  getUn,
  searchUn,
  type UnEntry,
} from "./data";
import {
  ACCIDENT_SCENARIOS,
  DANGER_LABEL,
  buildAccidentPlan,
  classMeta,
  dangerLevel,
  type AccidentScenarioId,
  type DangerLevel,
  type ViewMode,
} from "./hazards";

function Block({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
      <div className="text-sm leading-relaxed text-foreground">{children}</div>
    </div>
  );
}

function ClassChip({ hazardClass }: { hazardClass: string }) {
  const meta = classMeta(hazardClass);
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-[8px] border border-black/15 px-2 py-0.5 text-[11px] font-semibold tabular-nums shadow-sm"
      style={{ backgroundColor: meta.color, color: meta.textOn }}
      title={meta.nameDa}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current opacity-80"
        aria-hidden
      />
      {hazardClass}
    </span>
  );
}

function dangerTone(level: DangerLevel): string {
  if (level === "critical") {
    return "border-red-500/50 bg-red-500/15 text-foreground";
  }
  if (level === "high") {
    return "border-orange-500/45 bg-orange-500/14 text-foreground";
  }
  if (level === "elevated") {
    return "border-amber-500/40 bg-amber-500/12 text-foreground";
  }
  if (level === "moderate") {
    return "border-sky-500/35 bg-sky-500/10 text-foreground";
  }
  return "border-border bg-overlay text-foreground";
}

function freeQuantityLabel(row: UnEntry, da: boolean): string {
  if (row.exemptionLimit == null) {
    return da ? "Ingen fast grænse (kat. 4)" : "No fixed limit (cat. 4)";
  }
  if (row.exemptionLimit === 0) {
    return da ? "Ingen fritagelse" : "No exemption";
  }
  return da
    ? `Op til ${row.exemptionLimit} L eller kg`
    : `Up to ${row.exemptionLimit} L or kg`;
}

function initialFromPrefill(prefill?: ToolPrefill): {
  query: string;
  selected: UnEntry | null;
} {
  const raw = (prefill?.un ?? prefill?.q ?? "").trim();
  if (!raw) return { query: "", selected: null };
  const id = formatUn(raw);
  const row = getUn(id) ?? searchUn(raw, 1)[0] ?? null;
  return {
    query: row?.un ?? id,
    selected: row && formatUn(row.un) === id ? row : null,
  };
}

export function UnnrTool({ prefill }: { prefill?: ToolPrefill } = {}) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const seeded = useMemo(() => initialFromPrefill(prefill), [prefill]);
  const [query, setQuery] = useState(seeded.query);
  const [selected, setSelected] = useState<UnEntry | null>(seeded.selected);
  const [mode, setMode] = useState<ViewMode>("info");
  const [scenario, setScenario] = useState<AccidentScenarioId | null>(null);
  const detailRef = useRef<HTMLElement>(null);

  const results = useMemo(() => searchUn(query, 30), [query]);
  const list = query.trim() ? results : UN_ENTRIES.slice(0, 12);

  useEffect(() => {
    const next = initialFromPrefill(prefill);
    if (!next.query) return;
    setQuery(next.query);
    setSelected(next.selected);
  }, [prefill]);

  useEffect(() => {
    if (!selected) return;
    const id = window.requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    return () => window.cancelAnimationFrame(id);
  }, [selected?.un]);

  function pick(row: UnEntry) {
    setSelected(row);
    setMode("info");
    setScenario(null);
  }

  const level = selected ? dangerLevel(selected) : null;
  const danger = level ? DANGER_LABEL[level] : null;
  const meta = selected ? classMeta(selected.hazardClass) : null;
  const plan =
    selected && scenario
      ? buildAccidentPlan(selected, scenario, da)
      : null;

  return (
    <div className="kit-tool mx-auto max-w-3xl space-y-5">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Slå et UN-nummer op. Se fareniveau og vælg derefter information eller hvad der er sket, hvis uheldet er ude."
          : "Look up a UN number. See the hazard level, then choose information or what happened if there is an incident."}
      </p>

      <Field label={da ? "Søg UN-nummer eller stof" : "Search UN number or substance"}>
        <KitInput
          value={query}
          onChange={(e) => {
            const next = e.target.value;
            setQuery(next);
            if (!next.trim()) {
              setSelected(null);
              setScenario(null);
            }
          }}
          placeholder={
            da ? "fx 1203, diesel, lithium, syre…" : "e.g. 1203, diesel, lithium, acid…"
          }
          autoComplete="off"
        />
      </Field>

      <ul className="kit-scrollbar max-h-[min(18rem,44dvh)] space-y-1 overflow-y-auto overscroll-contain rounded-[14px] border border-border/80 bg-surface/40 p-1.5">
        {list.map((row) => {
          const name = da ? row.nameDa : row.nameEn;
          const active = selected?.un === row.un;
          const rowLevel = dangerLevel(row);
          return (
            <li key={row.un}>
              <button
                type="button"
                className={`${active ? pickerRowActiveClass : pickerRowClass} items-center gap-2.5 !rounded-[10px]`}
                onClick={() => pick(row)}
              >
                <span className="w-12 shrink-0 font-semibold tabular-nums text-foreground">
                  {row.un}
                </span>
                <span className="min-w-0 flex-1 truncate text-left">{name}</span>
                <ClassChip hazardClass={row.hazardClass} />
                <span
                  className={`hidden shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide sm:inline ${dangerTone(rowLevel)}`}
                >
                  {da ? DANGER_LABEL[rowLevel].da : DANGER_LABEL[rowLevel].en}
                </span>
              </button>
            </li>
          );
        })}
        {query.trim() && list.length === 0 ? (
          <li className="px-3 py-4 text-sm text-muted">
            {da ? "Ingen træffere i listen." : "No matches in the list."}
          </li>
        ) : null}
      </ul>

      {!selected ? (
        <p className="text-xs text-muted">
          {query.trim()
            ? da
              ? `${list.length} træf`
              : `${list.length} match${list.length === 1 ? "" : "es"}`
            : da
              ? `Viser ${list.length} af ${UN_ENTRIES.length}. Skriv for at filtrere.`
              : `Showing ${list.length} of ${UN_ENTRIES.length}. Type to filter.`}
        </p>
      ) : null}

      {selected && level && danger && meta ? (
        <article
          key={selected.un}
          ref={detailRef}
          className="kit-fade-in space-y-5"
        >
          <section
            className={`relative overflow-hidden rounded-[16px] border p-4 sm:p-5 ${dangerTone(level)}`}
          >
            <div
              className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full opacity-30 blur-2xl"
              style={{ backgroundColor: meta.color }}
              aria-hidden
            />
            <div className="relative space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <ClassChip hazardClass={selected.hazardClass} />
                <span className="rounded-[8px] border border-current/20 bg-background/50 px-2.5 py-1 text-xs font-semibold">
                  {da ? danger.da : danger.en}
                </span>
                {selected.packingGroup ? (
                  <span className="text-xs text-muted">
                    PG {selected.packingGroup}
                  </span>
                ) : null}
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted">
                  UN {selected.un}
                </p>
                <h2 className="mt-1 font-serif text-2xl tracking-tight text-foreground sm:text-[1.75rem]">
                  {da ? selected.nameDa : selected.nameEn}
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  {da ? meta.nameDa : meta.nameEn}
                  {" · "}
                  {selected.classificationCode}
                  {" · "}
                  {da ? "Tunnel" : "Tunnel"} {selected.tunnelCode}
                </p>
              </div>
              <p className="text-sm leading-relaxed">
                {da ? danger.hintDa : danger.hintEn}
              </p>
            </div>
          </section>

          <section className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMode("info");
                setScenario(null);
              }}
              className={`rounded-[14px] border px-4 py-3.5 text-left transition-colors ${
                mode === "info"
                  ? "border-accent bg-accent-soft text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              <p className="text-sm font-semibold text-foreground">
                {da ? "Information" : "Information"}
              </p>
              <p className="mt-1 text-xs leading-relaxed">
                {da
                  ? "Klasse, frimængde, stakning, lastbil og håndtering."
                  : "Class, free quantity, stacking, truck, and handling."}
              </p>
            </button>
            <button
              type="button"
              onClick={() => setMode("accident")}
              className={`rounded-[14px] border px-4 py-3.5 text-left transition-colors ${
                mode === "accident"
                  ? "border-red-500/50 bg-red-500/12 text-foreground"
                  : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              <p className="text-sm font-semibold text-foreground">
                {da ? "Der er sket et uheld" : "An incident happened"}
              </p>
              <p className="mt-1 text-xs leading-relaxed">
                {da
                  ? "Vælg hvad der er sket, og få de første skridt."
                  : "Choose what happened and get the first steps."}
              </p>
            </button>
          </section>

          {mode === "accident" ? (
            <section className="kit-tool-panel space-y-4 p-4 sm:p-5">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {da ? "Hvad er der sket?" : "What happened?"}
                </h3>
                <p className="mt-1 text-xs text-muted">
                  {da
                    ? "Vælg den situation der passer bedst. Svarene er et hurtigt overblik, ikke erstatning for SDS eller 112."
                    : "Pick the closest situation. Answers are a quick overview, not a substitute for the SDS or emergency services."}
                </p>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {ACCIDENT_SCENARIOS.map((item) => {
                  const active = scenario === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScenario(item.id)}
                      className={`rounded-[12px] border px-3.5 py-3 text-left transition-colors ${
                        active
                          ? "border-accent bg-accent-soft text-foreground"
                          : "border-border bg-background/70 text-muted hover:border-foreground/20 hover:text-foreground"
                      }`}
                    >
                      <p className="text-sm font-medium text-foreground">
                        {da ? item.titleDa : item.titleEn}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed">
                        {da ? item.hintDa : item.hintEn}
                      </p>
                    </button>
                  );
                })}
              </div>

              {plan && scenario ? (
                <div className="kit-fade-in space-y-4 border-t border-border pt-4">
                  {plan.call112 ? (
                    <div className="rounded-[12px] border border-red-500/45 bg-red-500/12 px-4 py-3">
                      <p className="text-sm font-semibold text-foreground">
                        {da
                          ? "Ring 112 hvis der er personfare, brand, store dampe eller stort udslip."
                          : "Call emergency services if there is personal risk, fire, heavy vapour, or a large release."}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {da
                          ? `Sig at der er farligt gods, UN ${selected.un}, og kort hvad der er sket.`
                          : `Say dangerous goods are involved, UN ${selected.un}, and briefly what happened.`}
                      </p>
                    </div>
                  ) : null}

                  <Block label={da ? "Gør dette først" : "Do this first"}>
                    <ol className="list-decimal space-y-2 pl-4">
                      {plan.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </Block>

                  {plan.avoid.length ? (
                    <Block label={da ? "Undgå" : "Avoid"}>
                      <ul className="list-disc space-y-1.5 pl-4 text-muted">
                        {plan.avoid.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </Block>
                  ) : null}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Block label={da ? "Værnemidler" : "PPE"}>
                      {plan.ppe}
                    </Block>
                    <Block label={da ? "Ved brand (generelt for stoffet)" : "Fire (general for this substance)"}>
                      {da ? selected.fireDa : selected.fireEn}
                    </Block>
                  </div>

                  <p className="text-xs leading-relaxed text-muted">
                    {plan.entryNote}
                  </p>
                </div>
              ) : null}
            </section>
          ) : (
            <section className="kit-tool-panel space-y-5 p-4 sm:p-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Block label={da ? "Frimængde" : "Free quantity"}>
                  <p>{freeQuantityLabel(selected, da)}</p>
                  <p className="mt-1 text-muted">
                    LQ {selected.limitedQuantity}
                    {" · "}
                    EQ {selected.exceptedQuantity}
                    {" · "}
                    {da ? "Kat." : "Cat."} {selected.transportCategory}
                  </p>
                </Block>

                <Block label={da ? "Stakning" : "Stacking"}>
                  <p>
                    {(da
                      ? STACK_POLICY_LABEL[selected.stack.policy].da
                      : STACK_POLICY_LABEL[selected.stack.policy].en) +
                      ". " +
                      (da
                        ? selected.stack.summaryDa
                        : selected.stack.summaryEn)}
                  </p>
                  <p className="mt-1 text-muted">
                    {(da ? "Må ovenpå: " : "May on top: ") +
                      (da
                        ? selected.stack.mayOnTopDa
                        : selected.stack.mayOnTopEn)}
                  </p>
                  <p className="mt-1 text-muted">
                    {(da ? "Må ikke: " : "Do not: ") +
                      (da ? selected.stack.neverDa : selected.stack.neverEn)}
                  </p>
                </Block>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Block label={da ? "I lastbil / trailer" : "On the truck"}>
                  {da ? selected.vehicleDa : selected.vehicleEn}
                </Block>
                <Block label={da ? "Håndtering" : "Handling"}>
                  {da ? selected.handlingDa : selected.handlingEn}
                </Block>
                <Block label={da ? "Ved spild" : "Spill"}>
                  {da ? selected.spillDa : selected.spillEn}
                </Block>
                <Block label={da ? "Ved brand" : "Fire"}>
                  {da ? selected.fireDa : selected.fireEn}
                </Block>
                <Block label={da ? "Værnemidler" : "PPE"}>
                  {da ? selected.ppeDa : selected.ppeEn}
                </Block>
                <Block label={da ? "Bemærkninger" : "Notes"}>
                  {da ? selected.notesDa : selected.notesEn}
                </Block>
              </div>
            </section>
          )}
        </article>
      ) : null}

      <details className="text-sm text-muted">
        <summary className="cursor-pointer text-foreground/80 transition-colors hover:text-foreground">
          {da ? "Generelle stakningsregler" : "General stacking rules"}
        </summary>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed">
          {(da ? STACK_SYSTEM_DA : STACK_SYSTEM_EN).map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </details>

      <p className="text-xs leading-relaxed text-muted">
        {da
          ? "Hurtigt overblik til undervisning og beredskab på pladsen. Ikke en komplet ADR Table A eller medicinsk rådgivning. Bekræft i gældende ADR, SDS og hos en DGSA. Ved tvivl om helbred: ring 112 eller Giftlinjen."
          : "Quick overview for training and on-site response. Not a complete ADR Table A or medical advice. Confirm in the current ADR, SDS, and with a DGSA. If health is in doubt: call emergency services or poison control."}
      </p>
    </div>
  );
}
