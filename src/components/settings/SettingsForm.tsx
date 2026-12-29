"use client";

import { useEffect, useMemo, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PinStarButton } from "@/components/search/PinStarButton";
import { HomeScreenSection } from "@/components/settings/HomeScreenSection";
import { fieldClass } from "@/components/tools/ui";
import { useDictionary } from "@/i18n/LanguageProvider";
import { getToolCopy } from "@/i18n/tools";
import {
  clearPersonalData,
  excludeTool,
  exportPersonalData,
  getExcludedIds,
  getPinnedSlugs,
  getShortcuts,
  importPersonalData,
  movePin,
  personalDataSummary,
  removeShortcut,
  restoreExcluded,
  setShortcut,
  shortcutConflict,
  togglePin,
  type Shortcut,
} from "@/lib/personal";
import { clearInstallPromptDismiss } from "@/lib/installPrompt";
import { clearStoredLocale, detectBrowserLocale } from "@/i18n/detect";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  clearRecentSlugs,
  getStoredRecentSlugs,
  isRecentEnabled,
  removeRecentSlug,
  setRecentEnabled,
} from "@/lib/recent";
import {
  THEME_EVENT,
  getStoredTheme,
  resetThemePreference,
  setThemePreference,
  type ThemePreference,
} from "@/lib/theme";
import { getToolBySlug, kitTools, tools } from "@/tools/registry";

export function SettingsForm() {
  const dictionary = useDictionary();
  const { setLocale } = useLanguage();
  const t = dictionary.personal;
  const [shortcuts, setShortcuts] = useState<Shortcut[]>([]);
  const [pins, setPins] = useState<string[]>([]);
  const [excluded, setExcluded] = useState<string[]>([]);
  const [recentSlugs, setRecentSlugs] = useState<string[]>([]);
  const [recentOn, setRecentOn] = useState(true);
  const [recentCleared, setRecentCleared] = useState(false);
  const [alias, setAlias] = useState("");
  const [toolId, setToolId] = useState("moms");
  const [error, setError] = useState("");
  const [cleared, setCleared] = useState(false);
  const [importNote, setImportNote] = useState("");
  const [summary, setSummary] = useState({ shortcuts: 0, pins: 0, recent: 0 });
  const [theme, setTheme] = useState<ThemePreference>("system");

  const refresh = () => {
    setShortcuts(getShortcuts());
    setPins(getPinnedSlugs());
    setExcluded(getExcludedIds());
    setRecentSlugs(getStoredRecentSlugs());
    setRecentOn(isRecentEnabled());
    setSummary(personalDataSummary());
  };

  useEffect(() => {
    document.title = `${t.title} · ${dictionary.brand}`;
  }, [t.title, dictionary.brand]);

  useEffect(() => {
    refresh();
    setTheme(getStoredTheme());
    const onTheme = (event: Event) => {
      const detail = (event as CustomEvent<{ preference?: ThemePreference }>)
        .detail;
      if (detail?.preference) setTheme(detail.preference);
      else setTheme(getStoredTheme());
    };
    window.addEventListener("kit:personal-changed", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener(THEME_EVENT, onTheme);
    return () => {
      window.removeEventListener("kit:personal-changed", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener(THEME_EVENT, onTheme);
    };
  }, []);

  const pinChoices = useMemo(
    () => kitTools.filter((tool) => tool.kind === "builtin"),
    [],
  );

  const shortcutChoices = useMemo(() => tools, []);

  const add = () => {
    setCleared(false);
    const conflict = shortcutConflict(alias);
    if (conflict?.type === "shortcut") {
      setError(t.conflictShortcut);
      return;
    }
    if (conflict?.type === "builtin") {
      setError(t.conflictBuiltin);
      return;
    }
    const result = setShortcut(alias, toolId);
    if (!result.ok) {
      setError(result.reason === "invalid" ? t.invalidAlias : t.conflictBuiltin);
      return;
    }
    setAlias("");
    setError("");
    refresh();
  };

  const clearAll = () => {
    clearPersonalData();
    refresh();
    setError("");
    setCleared(true);
    setRecentCleared(false);
  };

  const recentTools = useMemo(
    () =>
      recentSlugs
        .map((slug) => getToolBySlug(slug))
        .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool)),
    [recentSlugs],
  );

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

      <section className="space-y-3">
        <h2 className="text-sm font-medium">{t.appearanceTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.appearanceHelp}</p>
        <div
          role="radiogroup"
          aria-label={t.appearanceTitle}
          className="grid grid-cols-3 gap-2"
        >
          {(
            [
              { id: "light", label: t.themeLight },
              { id: "system", label: t.themeSystem },
              { id: "dark", label: t.themeDark },
            ] as const
          ).map((option) => {
            const active = theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setThemePreference(option.id);
                  setTheme(option.id);
                  setCleared(false);
                }}
                className={`kit-touch-target rounded-[10px] border px-3 py-3 text-sm font-medium sm:min-h-0 sm:py-2 ${
                  active
                    ? "border-accent bg-accent text-on-accent"
                    : "border-border bg-surface text-muted hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.languageTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.languageHelp}</p>
        <LanguageSwitcher />
      </section>

      <HomeScreenSection />

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.recentTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.recentHelp}</p>
        <label className="flex items-start gap-3 rounded-[12px] border border-border bg-surface px-3 py-3">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
            checked={recentOn}
            onChange={(event) => {
              const next = event.target.checked;
              setRecentEnabled(next);
              setRecentOn(next);
              setRecentCleared(false);
              setCleared(false);
              if (!next) setRecentSlugs(getStoredRecentSlugs());
              else refresh();
            }}
          />
          <span className="min-w-0">
            <span className="block text-sm font-medium text-foreground">
              {t.recentEnable}
            </span>
            <span className="mt-0.5 block text-xs text-muted sm:text-sm">
              {t.recentEnableHelp}
            </span>
          </span>
        </label>
        {recentTools.length === 0 ? (
          <p className="text-sm text-muted">{t.emptyRecent}</p>
        ) : (
          <ul className="space-y-3">
            {recentTools.map((tool) => {
              const copy = getToolCopy(dictionary, tool.id);
              return (
                <li
                  key={tool.id}
                  className="flex flex-col gap-2 rounded-[10px] border border-border/80 px-3 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:border-0 sm:px-0 sm:py-0"
                >
                  <span className="min-w-0 break-words">{copy.name}</span>
                  <button
                    type="button"
                    className="kit-touch-target inline-flex items-center justify-center self-start rounded-[8px] px-2.5 py-1.5 text-muted hover:bg-accent-soft hover:text-foreground sm:min-h-0 sm:min-w-0 sm:px-1 sm:py-0"
                    onClick={() => {
                      setRecentSlugs(removeRecentSlug(tool.slug));
                      setRecentCleared(false);
                      setCleared(false);
                    }}
                  >
                    {dictionary.search.removeRecent}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <button
          type="button"
          onClick={() => {
            clearRecentSlugs();
            setRecentSlugs([]);
            setRecentCleared(true);
            setCleared(false);
          }}
          disabled={recentSlugs.length === 0}
          className="kit-touch-target inline-flex w-full items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft disabled:opacity-40 sm:w-auto sm:min-h-0 sm:min-w-0"
        >
          {t.recentClear}
        </button>
        {recentCleared ? (
          <p className="text-sm text-foreground">{t.recentCleared}</p>
        ) : null}
      </section>

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.pinsTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.pinsHelp}</p>
        {pins.length === 0 ? (
          <p className="text-sm text-muted">{t.emptyPins}</p>
        ) : (
          <ul className="overflow-hidden rounded-[12px] border border-border divide-y divide-border">
            {pins.map((slug, index) => {
              const tool = tools.find((item) => item.slug === slug);
              if (!tool) return null;
              const copy = getToolCopy(dictionary, tool.id);
              return (
                <li
                  key={slug}
                  className="flex items-center gap-2 bg-surface px-2 py-1.5 sm:px-3 sm:py-2"
                >
                  <PinStarButton
                    pinned
                    alwaysVisible
                    label={`${dictionary.search.unpin}: ${copy.name}`}
                    title={dictionary.search.unpin}
                    onToggle={() => {
                      setPins(togglePin(slug));
                      setCleared(false);
                    }}
                  />
                  <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
                    {copy.name}
                  </span>
                  <span className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      aria-label={t.movePinUp}
                      disabled={index === 0}
                      className="kit-touch-target inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-muted hover:bg-accent-soft hover:text-foreground disabled:opacity-30 sm:h-8 sm:w-8"
                      onClick={() => {
                        setPins(movePin(slug, -1));
                        setCleared(false);
                      }}
                    >
                      <svg
                        aria-hidden
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      >
                        <path d="M6 9V3M3.5 5.5 6 3l2.5 2.5" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label={t.movePinDown}
                      disabled={index === pins.length - 1}
                      className="kit-touch-target inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-muted hover:bg-accent-soft hover:text-foreground disabled:opacity-30 sm:h-8 sm:w-8"
                      onClick={() => {
                        setPins(movePin(slug, 1));
                        setCleared(false);
                      }}
                    >
                      <svg
                        aria-hidden
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      >
                        <path d="M6 3v6M3.5 6.5 6 9l2.5-2.5" />
                      </svg>
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted">
            {t.pinTool}
          </span>
          <select
            className={fieldClass}
            defaultValue=""
            onChange={(event) => {
              const slug = event.target.value;
              if (!slug) return;
              setPins(togglePin(slug));
              event.target.value = "";
              setCleared(false);
            }}
          >
            <option value="" disabled>
              {t.pinTool}
            </option>
            {pinChoices
              .filter((tool) => !pins.includes(tool.slug))
              .map((tool) => {
                const copy = getToolCopy(dictionary, tool.id);
                return (
                  <option key={tool.id} value={tool.slug}>
                    {copy.name}
                  </option>
                );
              })}
          </select>
        </label>
      </section>

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.exclusionsTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.exclusionsHelp}</p>
        {excluded.length === 0 ? (
          <p className="text-sm text-muted">{t.emptyExclusions}</p>
        ) : (
          <ul className="space-y-3">
            {excluded.map((id) => {
              const copy = getToolCopy(dictionary, id);
              return (
                <li
                  key={id}
                  className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="min-w-0 break-words">{copy.name}</span>
                  <button
                    type="button"
                    className="kit-touch-target inline-flex items-center justify-center self-start rounded-[8px] px-2.5 py-1.5 text-muted hover:bg-accent-soft hover:text-foreground sm:min-h-0 sm:min-w-0 sm:px-1 sm:py-0"
                    onClick={() => {
                      setExcluded(restoreExcluded(id));
                      setCleared(false);
                    }}
                  >
                    {t.restoreExcluded}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-muted">
            {t.excludeTool}
          </span>
          <select
            className={fieldClass}
            defaultValue=""
            onChange={(event) => {
              const id = event.target.value;
              if (!id) return;
              setExcluded(excludeTool(id));
              event.target.value = "";
              setCleared(false);
            }}
          >
            <option value="" disabled>
              {t.excludeTool}
            </option>
            {shortcutChoices.map((tool) => {
              const copy = getToolCopy(dictionary, tool.id);
              return (
                <option key={tool.id} value={tool.id}>
                  {copy.name}
                </option>
              );
            })}
          </select>
        </label>
      </section>

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.shortcutsTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.shortcutsHelp}</p>
        <p className="text-xs text-muted sm:hidden">{t.shortcutsPhoneHelp}</p>
        {shortcuts.length === 0 ? (
          <p className="text-sm text-muted">{t.emptyShortcuts}</p>
        ) : (
          <ul className="space-y-3">
            {shortcuts.map((item) => {
              const copy = getToolCopy(dictionary, item.toolId);
              return (
                <li
                  key={item.alias}
                  className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <span className="min-w-0 break-words">
                    <span className="font-mono font-medium">{item.alias}</span>
                    <span className="text-muted"> → {copy.name}</span>
                  </span>
                  <button
                    type="button"
                    className="kit-touch-target inline-flex items-center justify-center self-start rounded-[8px] px-2.5 py-1.5 text-muted hover:bg-accent-soft hover:text-foreground sm:min-h-0 sm:min-w-0 sm:px-1 sm:py-0"
                    onClick={() => {
                      setShortcuts(removeShortcut(item.alias));
                      setCleared(false);
                    }}
                  >
                    {t.removeShortcut}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="grid gap-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-muted">
              {t.alias}
            </span>
            <input
              value={alias}
              onChange={(event) => {
                setAlias(event.target.value);
                setError("");
                setCleared(false);
              }}
              className={`${fieldClass} min-h-12 text-base`}
              maxLength={32}
              placeholder="pw"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "kit-shortcut-error" : undefined}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-muted">
              {t.tool}
            </span>
            <select
              value={toolId}
              onChange={(event) => setToolId(event.target.value)}
              className={fieldClass}
            >
              {shortcutChoices.map((tool) => {
                const copy = getToolCopy(dictionary, tool.id);
                return (
                  <option key={tool.id} value={tool.id}>
                    {copy.name}
                  </option>
                );
              })}
            </select>
          </label>
        </div>
        {error ? (
          <p id="kit-shortcut-error" className="text-sm text-foreground" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="button"
          onClick={add}
          className="kit-touch-target inline-flex w-full items-center justify-center rounded-[10px] bg-accent px-3 py-2.5 text-sm font-medium text-on-accent hover:opacity-90 sm:w-auto sm:min-h-0 sm:min-w-0"
        >
          {t.addShortcut}
        </button>
      </section>

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.resetLanguage}</h2>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className="kit-touch-target inline-flex items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft"
            onClick={() => {
              clearStoredLocale();
              setLocale(detectBrowserLocale());
            }}
          >
            {t.resetLanguage}
          </button>
          <button
            type="button"
            className="kit-touch-target inline-flex items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft"
            onClick={() => {
              resetThemePreference();
              setTheme("system");
            }}
          >
            {t.resetTheme}
          </button>
          <button
            type="button"
            className="kit-touch-target inline-flex items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft"
            onClick={() => clearInstallPromptDismiss()}
          >
            {t.showInstallAgain}
          </button>
        </div>
      </section>

      <section className="mt-10 space-y-3 border-t border-border pt-8">
        <h2 className="text-sm font-medium">{t.clearTitle}</h2>
        <p className="text-xs text-muted sm:text-sm">{t.clearHelp}</p>
        <p className="text-sm text-foreground">
          {t.clearCounts
            .replace(
              "{pins}",
              (summary.pins === 1 ? t.pinCountOne : t.pinCountMany).replace(
                "{n}",
                String(summary.pins),
              ),
            )
            .replace(
              "{shortcuts}",
              (summary.shortcuts === 1
                ? t.shortcutCountOne
                : t.shortcutCountMany
              ).replace("{n}", String(summary.shortcuts)),
            )
            .replace(
              "{recent}",
              (summary.recent === 1 ? t.recentCountOne : t.recentCountMany).replace(
                "{n}",
                String(summary.recent),
              ),
            )}
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            className="kit-touch-target inline-flex items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft"
            onClick={() => {
              const blob = new Blob([exportPersonalData()], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "kit-local-data.json";
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            {t.exportAction}
          </button>
          <label className="kit-touch-target inline-flex cursor-pointer items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft">
            {t.importAction}
            <input
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                event.target.value = "";
                if (!file) return;
                void file.text().then((text) => {
                  const ok = importPersonalData(text);
                  setImportNote(ok ? t.importDone : t.importFailed);
                  refresh();
                });
              }}
            />
          </label>
        </div>
        {importNote ? <p className="text-sm text-foreground">{importNote}</p> : null}
        <button
          type="button"
          onClick={clearAll}
          className="kit-touch-target inline-flex w-full items-center justify-center rounded-[10px] border border-border px-3 py-2.5 text-sm font-medium hover:bg-accent-soft sm:w-auto sm:min-h-0 sm:min-w-0"
        >
          {t.clearAction}
        </button>
        {cleared ? (
          <p className="text-sm text-foreground">{t.cleared}</p>
        ) : null}
      </section>
    </div>
  );
}
