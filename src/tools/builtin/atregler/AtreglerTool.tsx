"use client";

import { CopyButton } from "@/components/tools/CopyButton";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  ActionBar,
  Panel,
  PanelHeader,
  ToolShell,
} from "../_amo/ui";
import { TradePicker, TradeSummary, useAmoTrade } from "../_amo/TradePicker";

export function AtreglerTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const { tradeId, trade, setTrade } = useAmoTrade();

  const exportText = [
    da ? trade.nameDa : trade.nameEn,
    da ? trade.summaryDa : trade.summaryEn,
    "",
    ...(da ? trade.atFocusDa : trade.atFocusEn).map((l) => `- ${l}`),
    "",
    ...trade.atLinks.map(
      (l) => `${da ? l.labelDa : l.labelEn}: ${l.href}`,
    ),
  ].join("\n");

  return (
    <ToolShell
      intro={
        da
          ? "Vælg dit fag og se korte, vejledende fokuspunkter til AMO-arbejdet. Punkterne er ikke en facitliste. Links går til Arbejdstilsynet og lignende. Dette er ikke juridisk rådgivning."
          : "Pick your trade and see short, guiding focus points for OHS work. These are not a checklist of legal duties. Links go to the Working Environment Authority and similar sources. This is not legal advice."
      }
    >
      <TradePicker tradeId={tradeId} onChange={setTrade} />
      <TradeSummary trade={trade} />

      <Panel>
        <PanelHeader
          title={da ? "Fokuspunkter" : "Focus points"}
          subtitle={
            da
              ? "Brug dem i APV, sikkerhedsrunde og AMO-møder."
              : "Use them in workplace assessments, safety walks, and OHS meetings."
          }
        />
        <ul className="space-y-2.5">
          {(da ? trade.atFocusDa : trade.atFocusEn).map((line) => (
            <li
              key={line}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
            >
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden
              />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel>
        <PanelHeader title={da ? "Læs mere" : "Read more"} />
        <ul className="space-y-2">
          {trade.atLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-accent underline-offset-2 hover:underline"
              >
                {da ? link.labelDa : link.labelEn}
              </a>
            </li>
          ))}
        </ul>
      </Panel>

      <ActionBar>
        <CopyButton
          value={exportText}
          label={da ? "Kopiér oversigt" : "Copy overview"}
          copiedLabel={da ? "Kopieret" : "Copied"}
        />
      </ActionBar>
    </ToolShell>
  );
}
