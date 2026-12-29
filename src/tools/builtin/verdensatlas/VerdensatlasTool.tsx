"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Field,
  KitInput,
  Segmented,
  secondaryBtnClass,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { ToolPrefill } from "@/tools/prefill";
import { AtlasMap } from "./AtlasMap";
import {
  COUNTRIES,
  REGIONS,
  flagEmoji,
  formatAreaKm2,
  formatPopulation,
  matchesCountry,
  searchCountries,
  regionLabel,
  type RegionId,
} from "./countries";

type View = "list" | "map";

function seedFromPrefill(prefill?: ToolPrefill): {
  query: string;
  selectedId: string;
} {
  const countryId = prefill?.country?.trim().toLowerCase();
  if (countryId && COUNTRIES.some((c) => c.id === countryId)) {
    const found = COUNTRIES.find((c) => c.id === countryId)!;
    return {
      query: prefill?.q?.trim() || found.nameDa,
      selectedId: found.id,
    };
  }
  const raw = (prefill?.q ?? "").trim();
  if (!raw) return { query: "", selectedId: "dk" };
  const hit = searchCountries(raw, 1)[0];
  return {
    query: raw,
    selectedId: hit?.id ?? "dk",
  };
}

function Fact({
  label,
  children,
  wide,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="text-[11px] font-medium uppercase tracking-wide text-muted">
        {label}
      </dt>
      <dd className="mt-0.5 text-sm leading-snug text-foreground">{children}</dd>
    </div>
  );
}

export function VerdensatlasTool({ prefill }: { prefill?: ToolPrefill } = {}) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const seeded = useMemo(() => seedFromPrefill(prefill), [prefill]);
  const [view, setView] = useState<View>("map");
  const [region, setRegion] = useState<RegionId | "all">("all");
  const [query, setQuery] = useState(seeded.query);
  const [selectedId, setSelectedId] = useState(seeded.selectedId);
  const detailRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const next = seedFromPrefill(prefill);
    if (!next.query && next.selectedId === "dk" && !prefill?.country) return;
    setQuery(next.query);
    setSelectedId(next.selectedId);
  }, [prefill]);

  const filtered = useMemo(() => {
    return COUNTRIES.filter((c) => {
      if (region !== "all" && c.region !== region) return false;
      return matchesCountry(c, query);
    });
  }, [region, query]);

  const selected =
    COUNTRIES.find((c) => c.id === selectedId) ??
    filtered[0] ??
    COUNTRIES[0]!;

  function select(id: string) {
    setSelectedId(id);
    window.requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
  }

  const density =
    selected.areaKm2 > 0
      ? Math.round(selected.population / selected.areaKm2)
      : 0;

  return (
    <div className="kit-tool mx-auto max-w-5xl space-y-5">
      <p className="text-sm leading-relaxed text-muted">
        {da
          ? "Udforsk lande på et rigtigt verdenskort. Søg eller tryk på et punkt for hovedstad, befolkning, areal, valuta, sprog og tidszoner."
          : "Explore countries on a real world map. Search or tap a point for capital, population, area, currency, languages, and time zones."}
      </p>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <Segmented
          value={view}
          onChange={setView}
          ariaLabel={da ? "Visning" : "View"}
          options={[
            { id: "map", label: da ? "Kort" : "Map" },
            { id: "list", label: da ? "Liste" : "List" },
          ]}
        />
        <Field label={da ? "Søg" : "Search"}>
          <KitInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              da
                ? "Land, hovedstad, valuta eller sprog"
                : "Country, capital, currency, or language"
            }
            aria-label={da ? "Søg lande" : "Search countries"}
          />
        </Field>
      </div>

      <div className="kit-h-scroll gap-2">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            type="button"
            className={`${secondaryBtnClass} ${
              region === r.id ? "border-accent bg-accent-soft" : ""
            }`}
            onClick={() => setRegion(r.id)}
          >
            {da ? r.nameDa : r.nameEn}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="kit-tool-panel space-y-3 p-3 sm:p-4">
          {view === "map" ? (
            <AtlasMap
              countries={filtered.length ? filtered : COUNTRIES}
              selectedId={selected.id}
              onSelect={select}
              da={da}
            />
          ) : null}

          {filtered.length === 0 ? (
            <p className="text-sm text-muted">
              {da
                ? "Ingen lande matcher søgningen."
                : "No countries match the search."}
            </p>
          ) : (
            <ul
              className={`space-y-1 overflow-y-auto ${
                view === "map" ? "max-h-[220px]" : "max-h-[min(52dvh,28rem)]"
              }`}
            >
              {filtered.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => select(c.id)}
                    className={`flex w-full items-center gap-2.5 rounded-[8px] border px-3 py-2 text-left text-sm transition-colors ${
                      c.id === selected.id
                        ? "border-accent bg-accent-soft text-foreground"
                        : "border-transparent text-muted hover:bg-overlay hover:text-foreground"
                    }`}
                  >
                    <span className="w-6 shrink-0 text-base leading-none" aria-hidden>
                      {flagEmoji(c.id)}
                    </span>
                    <span className="min-w-0 flex-1 truncate">
                      {da ? c.nameDa : c.nameEn}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-muted">
                      {c.currency}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="text-xs text-muted">
            {da
              ? `${COUNTRIES.length} lande. Befolkning cirka midt-2024. Punkterne ligger ved hovedstæderne.`
              : `${COUNTRIES.length} countries. Population about mid-2024. Points mark capital cities.`}
          </p>
        </section>

        <section
          ref={detailRef}
          className="kit-tool-panel space-y-4 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <span
              className="mt-0.5 text-3xl leading-none drop-shadow-sm"
              aria-hidden
            >
              {flagEmoji(selected.id)}
            </span>
            <div className="min-w-0">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {da ? selected.nameDa : selected.nameEn}
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                {regionLabel(selected.region, da)} ·{" "}
                <span className="uppercase tracking-wide">{selected.id}</span>
              </p>
            </div>
          </div>

          <dl className="grid gap-3.5 sm:grid-cols-2">
            <Fact label={da ? "Hovedstad" : "Capital"}>
              {da ? selected.capitalDa : selected.capitalEn}
            </Fact>
            <Fact label={da ? "Landekode" : "Country code"}>
              <span className="tabular-nums uppercase">{selected.id}</span>
              <span className="text-muted"> · {selected.callingCode}</span>
            </Fact>
            <Fact label={da ? "Befolkning (ca.)" : "Population (approx.)"}>
              <span className="tabular-nums">
                {formatPopulation(selected.population, da)}
              </span>
            </Fact>
            <Fact label={da ? "Areal" : "Area"}>
              <span className="tabular-nums">
                {formatAreaKm2(selected.areaKm2, da)}
              </span>
              {density > 0 ? (
                <span className="mt-0.5 block text-xs text-muted">
                  {da
                    ? `Ca. ${formatPopulation(density, true)} indb./km²`
                    : `About ${formatPopulation(density, false)} people/km²`}
                </span>
              ) : null}
            </Fact>
            <Fact label={da ? "Valuta" : "Currency"}>
              <span className="tabular-nums">{selected.currency}</span>
              <span className="text-muted">
                {" "}
                ·{" "}
                {da ? selected.currencyNameDa : selected.currencyNameEn}
              </span>
            </Fact>
            <Fact label={da ? "Sprog" : "Languages"}>
              {da ? selected.languagesDa : selected.languagesEn}
            </Fact>
            <Fact label={da ? "Region" : "Region"}>
              {regionLabel(selected.region, da)}
            </Fact>
            <Fact label={da ? "Koordinater" : "Coordinates"}>
              <span className="tabular-nums">
                {selected.lat.toFixed(2)}°, {selected.lon.toFixed(2)}°
              </span>
            </Fact>
            <Fact label={da ? "Tidszoner" : "Time zones"} wide>
              {da ? selected.tzNoteDa : selected.tzNoteEn}
            </Fact>
          </dl>
        </section>
      </div>
    </div>
  );
}
