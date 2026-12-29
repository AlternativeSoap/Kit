"use client";

import { useEffect, useState } from "react";
import { CopyButton } from "@/components/tools/CopyButton";
import { Field, KitInput, primaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

const CURRENCIES = ["DKK", "EUR", "USD", "GBP", "SEK", "NOK", "CHF", "PLN"] as const;

export function ValutaTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [from, setFrom] = useState("EUR");
  const [to, setTo] = useState("DKK");
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState<number | null>(null);
  const [asOf, setAsOf] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    setError("");
    try {
      if (!navigator.onLine) {
        throw new Error("offline");
      }
      const response = await fetch(
        `https://api.frankfurter.dev/v1/latest?from=${from}&to=${to}`,
      );
      if (!response.ok) throw new Error("http");
      const data = (await response.json()) as {
        date?: string;
        rates?: Record<string, number>;
      };
      const next = data.rates?.[to];
      if (!next) throw new Error("rate");
      setRate(next);
      setAsOf(data.date ?? "");
    } catch {
      setRate(null);
      setError(
        da
          ? "Kursen kunne ikke hentes. Tjek nettet, eller brug den manuelle valutaomregner."
          : "The rate could not be fetched. Check the connection, or use the manual currency converter.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
    // Reload when the pair changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to]);

  const amountN = Number(amount.replace(",", "."));
  const converted =
    rate !== null && Number.isFinite(amountN) ? amountN * rate : null;

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <p className="text-sm text-muted">
        {da
          ? "Henter aktuelle ECB-kurser via Frankfurter. Tallene er vejledende og ikke Nationalbankens officielle kurser."
          : "Fetches current ECB rates via Frankfurter. Figures are indicative and are not Danmarks Nationalbank official rates."}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={da ? "Fra" : "From"}>
          <select
            className="kit-field w-full rounded-[10px] border border-border bg-surface px-3 py-2.5"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          >
            {CURRENCIES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </Field>
        <Field label={da ? "Til" : "To"}>
          <select
            className="kit-field w-full rounded-[10px] border border-border bg-surface px-3 py-2.5"
            value={to}
            onChange={(event) => setTo(event.target.value)}
          >
            {CURRENCIES.map((code) => (
              <option key={code} value={code}>
                {code}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label={da ? "Beløb" : "Amount"}>
        <KitInput
          value={amount}
          inputMode="decimal"
          onChange={(event) => setAmount(event.target.value)}
        />
      </Field>
      {error ? <p className="text-sm text-foreground">{error}</p> : null}
      {converted !== null ? (
        <div className="rounded-[12px] border border-border bg-surface px-4 py-4">
          <p className="text-2xl font-semibold tracking-tight">
            {converted.toLocaleString(da ? "da-DK" : "en-GB", {
              maximumFractionDigits: 2,
            })}{" "}
            {to}
          </p>
          <p className="mt-1 text-sm text-muted">
            1 {from} = {rate} {to}
            {asOf ? ` · ${asOf}` : ""}
          </p>
          <div className="mt-3">
            <CopyButton
              value={`${converted.toFixed(2)} ${to}`}
              label={da ? "Kopiér" : "Copy"}
              copiedLabel={da ? "Kopieret" : "Copied"}
            />
          </div>
        </div>
      ) : null}
      <button
        type="button"
        className={primaryBtnClass}
        onClick={() => void load()}
        disabled={loading}
      >
        {loading ? (da ? "Henter…" : "Loading…") : da ? "Opdater kurs" : "Refresh rate"}
      </button>
    </div>
  );
}
