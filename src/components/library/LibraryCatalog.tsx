"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { fieldClass } from "@/components/tools/ui";
import { useDictionary, useLanguage } from "@/i18n/LanguageProvider";
import type { Dictionary } from "@/i18n/types";
import { getToolCopy } from "@/i18n/tools";
import { getUsageCounts } from "@/lib/personal";
import { listLibraryCatalog, sortLibraryEntries } from "@/lib/search";
import { normalize } from "@/lib/search/normalize";
import {
  LIBRARY_CATEGORIES,
  isLibraryCategoryId,
  toolIdsForCategory,
  type LibraryCategoryId,
} from "@/tools/libraryCategories";
import type { ToolDefinition } from "@/tools/types";

type LibraryScope = "tools" | "sites" | "all";
type CategoryFilter = "all" | LibraryCategoryId;

function ToolList({ tools }: { tools: ToolDefinition[] }) {
  const dictionary = useDictionary();

  return (
    <ul className="divide-y divide-border border-y border-border">
      {tools.map((tool) => {
        const copy = getToolCopy(dictionary, tool.id);
        let host: string | null = null;
        if (tool.kind === "external" && tool.href) {
          try {
            host = new URL(tool.href).host;
          } catch {
            host = null;
          }
        }

        return (
          <li key={tool.id}>
            <Link
              href={`/t/${tool.slug}`}
              className="kit-library-row flex min-h-14 flex-col justify-center gap-0.5 py-3 transition-colors hover:bg-accent-soft/60 focus-visible:bg-accent-soft/60 focus-visible:outline-none sm:min-h-0 sm:py-3.5"
            >
              <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-[15px] font-medium text-foreground">
                  {copy.name}
                </span>
                {host ? (
                  <span className="font-mono text-[12px] text-muted">
                    {host}
                  </span>
                ) : null}
              </span>
              <span className="text-[13px] leading-snug text-muted">
                {copy.description}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function matchesFilter(
  tool: ToolDefinition,
  dictionary: Dictionary,
  query: string,
): boolean {
  if (!query) return true;
  const copy = getToolCopy(dictionary, tool.id);
  const host =
    tool.kind === "external" && tool.href
      ? (() => {
          try {
            return new URL(tool.href).host;
          } catch {
            return "";
          }
        })()
      : "";
  const haystack = normalize(
    `${copy.name} ${copy.description} ${tool.slug} ${host} ${(tool.aliases ?? []).join(" ")} ${(tool.tags ?? []).join(" ")}`,
  );
  return haystack.includes(query);
}

function FilterChips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string; count?: number }>;
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="kit-h-scroll gap-1">
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={`kit-touch-target inline-flex shrink-0 items-center gap-2 rounded-[10px] px-3 py-2 text-sm font-medium transition-colors sm:min-h-0 ${
              active
                ? "bg-accent text-on-accent"
                : "text-muted hover:bg-accent-soft hover:text-foreground"
            }`}
          >
            {option.label}
            {option.count != null ? (
              <span
                className={`tabular-nums text-xs ${
                  active ? "text-on-accent/80" : "text-muted"
                }`}
              >
                {option.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function LibraryCatalog() {
  const { dictionary } = useLanguage();
  const t = dictionary.library;
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat");
  const [filter, setFilter] = useState("");
  const [scope, setScope] = useState<LibraryScope>("tools");
  const [category, setCategory] = useState<CategoryFilter>(() =>
    initialCat && isLibraryCategoryId(initialCat) ? initialCat : "all",
  );
  const [usageCounts, setUsageCounts] = useState<Record<string, number>>({});
  const [randomSalt] = useState(() => {
    const day = Math.floor(Date.now() / 86_400_000);
    return day * 9973 + 17;
  });

  useEffect(() => {
    const cat = searchParams.get("cat");
    if (cat && isLibraryCategoryId(cat)) {
      setCategory(cat);
      setScope("tools");
      return;
    }
    if (!cat) return;
    setCategory("all");
  }, [searchParams]);

  useEffect(() => {
    document.title = `${t.title} · ${dictionary.brand}`;
  }, [t.title, dictionary.brand]);

  useEffect(() => {
    const refresh = () => setUsageCounts(getUsageCounts());
    refresh();
    window.addEventListener("kit:personal-changed", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("kit:personal-changed", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const sortOptions = useMemo(
    () => ({ usage: usageCounts, randomSalt }),
    [usageCounts, randomSalt],
  );

  const catalog = useMemo(
    () => listLibraryCatalog(dictionary, sortOptions),
    [dictionary, sortOptions],
  );

  const query = normalize(filter);

  const categoryIds = useMemo(
    () => (category === "all" ? null : toolIdsForCategory(category)),
    [category],
  );

  const filtered = useMemo(() => {
    const builtins = sortLibraryEntries(
      catalog.builtins.filter((tool) => {
        if (categoryIds && !categoryIds.has(tool.id)) return false;
        return matchesFilter(tool, dictionary, query);
      }),
      sortOptions,
    );
    const externals =
      category === "all"
        ? sortLibraryEntries(
            catalog.externals.filter((tool) =>
              matchesFilter(tool, dictionary, query),
            ),
            sortOptions,
          )
        : [];
    return { builtins, externals };
  }, [catalog, category, categoryIds, dictionary, query, sortOptions]);

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<LibraryCategoryId, number>;
    for (const cat of LIBRARY_CATEGORIES) {
      const ids = new Set(cat.toolIds);
      counts[cat.id] = catalog.builtins.filter(
        (tool) => ids.has(tool.id) && matchesFilter(tool, dictionary, query),
      ).length;
    }
    return counts;
  }, [catalog.builtins, dictionary, query]);

  const scopeOptions: Array<{
    id: LibraryScope;
    label: string;
    count: number;
  }> = [
    {
      id: "tools",
      label: t.scopeTools,
      count: filtered.builtins.length,
    },
    {
      id: "sites",
      label: t.scopeSites,
      count: filtered.externals.length,
    },
    {
      id: "all",
      label: t.scopeAll,
      count: filtered.builtins.length + filtered.externals.length,
    },
  ];

  const categoryOptions: Array<{
    id: CategoryFilter;
    label: string;
    count?: number;
  }> = [
    { id: "all", label: t.categoryAll },
    ...LIBRARY_CATEGORIES.map((cat) => ({
      id: cat.id as CategoryFilter,
      label: t.categories[cat.id],
      count: categoryCounts[cat.id],
    })),
  ];

  const effectiveScope: LibraryScope =
    category !== "all" && scope === "sites" ? "tools" : scope;
  const showTools = effectiveScope === "tools" || effectiveScope === "all";
  const showSites =
    category === "all" &&
    (effectiveScope === "sites" || effectiveScope === "all");
  const visibleTools = showTools ? filtered.builtins : [];
  const visibleSites = showSites ? filtered.externals : [];
  const total = visibleTools.length + visibleSites.length;

  return (
    <div className="mx-auto w-full max-w-2xl">
      <header className="mb-8">
        <h1 className="font-serif text-[1.75rem] leading-tight tracking-tight text-foreground sm:text-4xl">
          {t.title}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
          {t.description}
        </p>
      </header>

      <div className="sticky top-[var(--kit-chrome-offset)] z-20 mb-8 space-y-4 bg-background/95 py-2 backdrop-blur">
        <FilterChips
          label={t.scopeLabel}
          value={effectiveScope}
          options={scopeOptions}
          onChange={setScope}
        />

        <FilterChips
          label={t.categoryLabel}
          value={category}
          options={categoryOptions}
          onChange={(id) => {
            setCategory(id);
            if (id !== "all") setScope("tools");
          }}
        />

        <label className="block">
          <span className="sr-only">{t.filterLabel}</span>
          <input
            type="search"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder={t.filterPlaceholder}
            className={`${fieldClass} px-4 py-3`}
          />
        </label>
      </div>

      {total === 0 ? (
        <p className="text-sm text-muted">{t.emptyFilter}</p>
      ) : (
        <div className="space-y-10">
          {visibleTools.length > 0 ? (
            <section>
              {effectiveScope === "all" || category !== "all" ? (
                <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.06em] text-muted">
                  {category !== "all"
                    ? t.categories[category]
                    : t.toolsHeading}
                </h2>
              ) : null}
              <ToolList tools={visibleTools} />
            </section>
          ) : null}
          {visibleSites.length > 0 ? (
            <section>
              {effectiveScope === "all" ? (
                <h2 className="mb-3 text-xs font-medium uppercase tracking-[0.06em] text-muted">
                  {t.sitesHeading}
                </h2>
              ) : null}
              <ToolList tools={visibleSites} />
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
