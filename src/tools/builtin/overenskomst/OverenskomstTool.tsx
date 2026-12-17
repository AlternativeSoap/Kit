"use client";

import { useMemo, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import {
  Field,
  KitInput,
  KitSelect,
  Segmented,
} from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  ActionBar,
  Panel,
  PanelHeader,
  Stat,
  StatStrip,
  ToolShell,
} from "../_amo/ui";
import { TradePicker, useAmoTrade } from "../_amo/TradePicker";
import type { AmoTradeId } from "../_amo/trades";
import {
  PACKAGE_TOPICS,
  UNIONS,
  calculatePayPackage,
  unionsForTrade,
  type UnionId,
} from "./calc";

type Tab = "finder" | "package";

function money(n: number, da: boolean) {
  return new Intl.NumberFormat(da ? "da-DK" : "en-GB", {
    style: "currency",
    currency: "DKK",
    maximumFractionDigits: 0,
  }).format(n);
}

function parseAmount(s: string): number {
  const n = Number(String(s).trim().replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}

export function OverenskomstTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const { tradeId, setTrade } = useAmoTrade();
  const [tab, setTab] = useState<Tab>("finder");
  const [unionId, setUnionId] = useState<UnionId | "">("");
  const [baseMonthly, setBaseMonthly] = useState("");
  const [allowancesMonthly, setAllowancesMonthly] = useState("");
  const [pensionPercent, setPensionPercent] = useState("10");
  const [holidayPercent, setHolidayPercent] = useState("");
  const [otherMonthly, setOtherMonthly] = useState("");

  const unions = useMemo(() => unionsForTrade(tradeId), [tradeId]);
  const selectedUnion = UNIONS.find((u) => u.id === unionId);

  const pay = useMemo(() => {
    if (!baseMonthly.trim()) return null;
    return calculatePayPackage({
      baseMonthly: parseAmount(baseMonthly),
      allowancesMonthly: allowancesMonthly.trim()
        ? parseAmount(allowancesMonthly)
        : 0,
      pensionPercent: pensionPercent.trim()
        ? parseAmount(pensionPercent)
        : NaN,
      holidayPercent: holidayPercent.trim()
        ? parseAmount(holidayPercent)
        : 0,
      otherMonthly: otherMonthly.trim() ? parseAmount(otherMonthly) : 0,
    });
  }, [
    baseMonthly,
    allowancesMonthly,
    pensionPercent,
    holidayPercent,
    otherMonthly,
  ]);

  const exportText = useMemo(() => {
    if (tab === "package" && pay) {
      return [
        da ? "Lønpakke (eget skøn, ikke nettoudbetaling)" : "Pay package (your estimate, not net pay)",
        `${da ? "Løn + tillæg + øvrigt / md" : "Pay + allowances + other / mo"}: ${money(pay.monthlyCash, da)}`,
        `${da ? "Arb.giverpension / md" : "Employer pension / mo"}: ${money(pay.employerPensionMonthly, da)}`,
        `${da ? "Feriepenge / md (optjening)" : "Holiday pay / mo (accrual)"}: ${money(pay.holidayMonthly, da)}`,
        `${da ? "Feriepenge / år (skøn)" : "Holiday pay / yr (est.)"}: ${money(pay.holidayYearly, da)}`,
        `${da ? "Samlet pakke / md (skøn)" : "Package total / mo (est.)"}: ${money(pay.monthlyTotal, da)}`,
        `${da ? "Samlet pakke / år (skøn)" : "Package total / yr (est.)"}: ${money(pay.yearlyTotal, da)}`,
      ].join("\n");
    }
    if (!selectedUnion) return "";
    const covers = da ? selectedUnion.coversDa : selectedUnion.coversEn;
    return [
      da ? selectedUnion.nameDa : selectedUnion.nameEn,
      "",
      da ? "Typiske emner at tjekke:" : "Typical topics to check:",
      ...(da ? PACKAGE_TOPICS.da : PACKAGE_TOPICS.en).map((t) => `- ${t}`),
      "",
      da ? "Hvad forbundet typisk dækker:" : "What the union typically covers:",
      ...covers.map((c) => `- ${c}`),
      "",
      ...selectedUnion.links.map(
        (l) => `${da ? l.labelDa : l.labelEn}: ${l.href}`,
      ),
    ].join("\n");
  }, [tab, pay, selectedUnion, da]);

  const onTradeChange = (id: AmoTradeId) => {
    setTrade(id);
    setUnionId("");
  };

  const canCopy = Boolean(exportText.trim());

  return (
    <ToolShell
      intro={
        da
          ? "Find hvilken type vilkår der typisk dækkes, og gå til officielle sider. Udfyld selv din lønpakke. Kit har ingen indbyggede facit-satser."
          : "See what terms are typically covered, and open official pages. Fill in your own pay package. Kit has no built-in official rates."
      }
    >
      <Segmented
        value={tab}
        onChange={setTab}
        ariaLabel={da ? "Sektion" : "Section"}
        options={[
          { id: "finder", label: da ? "Finder" : "Finder" },
          { id: "package", label: da ? "Lønpakke" : "Pay package" },
        ]}
      />

      {tab === "finder" ? (
        <>
          <TradePicker tradeId={tradeId} onChange={onTradeChange} />
          <Field
            label={da ? "Fagforening / organisation" : "Union / organisation"}
          >
            <KitSelect
              value={unionId}
              onChange={(e) => setUnionId(e.target.value as UnionId | "")}
            >
              <option value="">{da ? "Vælg…" : "Choose…"}</option>
              {unions.map((u) => (
                <option key={u.id} value={u.id}>
                  {da ? u.nameDa : u.nameEn}
                </option>
              ))}
            </KitSelect>
          </Field>

          <Panel>
            <PanelHeader
              title={da ? "Hvad dækkes typisk?" : "What is typically covered?"}
              subtitle={
                da
                  ? "Tjekliste – ikke satser. Tjek altid den gældende overenskomst."
                  : "Checklist only – not rates. Always check the current agreement."
              }
            />
            <ul className="space-y-2">
              {(da ? PACKAGE_TOPICS.da : PACKAGE_TOPICS.en).map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {topic}
                </li>
              ))}
            </ul>
          </Panel>

          {selectedUnion ? (
            <Panel>
              <PanelHeader
                title={da ? selectedUnion.nameDa : selectedUnion.nameEn}
              />
              <ul className="mb-4 space-y-2">
                {(da ? selectedUnion.coversDa : selectedUnion.coversEn).map(
                  (line) => (
                    <li key={line} className="text-sm text-foreground">
                      · {line}
                    </li>
                  ),
                )}
              </ul>
              <ul className="space-y-2">
                {selectedUnion.links.map((link) => (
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
          ) : (
            <Panel>
              <PanelHeader
                title={
                  da
                    ? "Vælg fagforening for links"
                    : "Pick a union for links"
                }
              />
              <p className="text-sm text-muted">
                {da
                  ? "Listen er kurateret efter de syv AMO-fag. Den er ikke komplet."
                  : "The list is curated for the seven AMO trades. It is not complete."}
              </p>
            </Panel>
          )}
        </>
      ) : (
        <>
          <Panel>
            <PanelHeader
              title={da ? "Din lønpakke" : "Your pay package"}
              subtitle={
                da
                  ? "Du udfylder tallene selv. Summeringen er et groft overblik over pakkens værdi, ikke din nettoudbetaling."
                  : "You enter the numbers yourself. The sum is a rough package-value overview, not your net pay."
              }
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <Field
                label={da ? "Grundløn pr. måned (DKK)" : "Base pay / month (DKK)"}
              >
                <KitInput
                  inputMode="decimal"
                  value={baseMonthly}
                  onChange={(e) => setBaseMonthly(e.target.value)}
                  placeholder="32000"
                />
              </Field>
              <Field
                label={da ? "Tillæg pr. måned (DKK)" : "Allowances / month (DKK)"}
              >
                <KitInput
                  inputMode="decimal"
                  value={allowancesMonthly}
                  onChange={(e) => setAllowancesMonthly(e.target.value)}
                  placeholder="1500"
                />
              </Field>
              <Field
                label={da ? "Pension arbejdsgiver (%)" : "Employer pension (%)"}
                hint={
                  da
                    ? "Kun arbejdsgiverdelen. Mange aftaler ligger omkring 10 % fra arbejdsgiver (plus egenandel). Tjek din overenskomst."
                    : "Employer share only. Many agreements sit around 10% from the employer (plus your own share). Check your agreement."
                }
              >
                <KitInput
                  inputMode="decimal"
                  value={pensionPercent}
                  onChange={(e) => setPensionPercent(e.target.value)}
                  placeholder="10"
                />
              </Field>
              <Field
                label={da ? "Feriepenge (%)" : "Holiday pay (%)"}
                hint={
                  da
                    ? "Sæt 12,5 % for mange timelønnede. Funktionærer har ofte løn under ferie i stedet. Lad feltet stå tomt, hvis det ikke gælder dig."
                    : "Use 12.5% for many hourly workers. Salaried staff often get paid holiday instead. Leave blank if it does not apply."
                }
              >
                <KitInput
                  inputMode="decimal"
                  value={holidayPercent}
                  onChange={(e) => setHolidayPercent(e.target.value)}
                  placeholder="12,5"
                />
              </Field>
              <Field
                label={
                  da
                    ? "Øvrige goder pr. måned (DKK)"
                    : "Other benefits / month (DKK)"
                }
                hint={
                  da
                    ? "Fx sundhedsordning, telefon – omregnet til månedsværdi."
                    : "e.g. health plan, phone – as a monthly value."
                }
              >
                <KitInput
                  inputMode="decimal"
                  value={otherMonthly}
                  onChange={(e) => setOtherMonthly(e.target.value)}
                />
              </Field>
            </div>
          </Panel>

          {pay ? (
            <>
              <StatStrip>
                <Stat
                  label={da ? "Løn m.m. / md" : "Pay etc. / mo"}
                  value={money(pay.monthlyCash, da)}
                />
                <Stat
                  label={da ? "Pension / md" : "Pension / mo"}
                  value={money(pay.employerPensionMonthly, da)}
                />
                <Stat
                  label={da ? "Ferie / år" : "Holiday / yr"}
                  value={money(pay.holidayYearly, da)}
                />
                <Stat
                  label={da ? "Pakke / år" : "Package / yr"}
                  value={money(pay.yearlyTotal, da)}
                  accent
                />
              </StatStrip>
              <p className="text-xs text-muted">
                {da
                  ? `Feriepenge ca. ${money(pay.holidayMonthly, da)} pr. måned i optjening. Pakke pr. måned ca. ${money(pay.monthlyTotal, da)}.`
                  : `Holiday accrual about ${money(pay.holidayMonthly, da)} per month. Package per month about ${money(pay.monthlyTotal, da)}.`}
              </p>
            </>
          ) : (
            <p className="text-sm text-muted">
              {da
                ? "Udfyld en grundløn over 0 for at se et overblik."
                : "Enter a base pay above 0 to see an overview."}
            </p>
          )}
        </>
      )}

      <ActionBar>
        <CopyButton
          value={canCopy ? exportText : ""}
          label={da ? "Kopiér" : "Copy"}
          copiedLabel={da ? "Kopieret" : "Copied"}
        />
      </ActionBar>
    </ToolShell>
  );
}
