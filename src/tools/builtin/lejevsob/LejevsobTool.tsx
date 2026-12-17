"use client";

import { useMemo, useState } from "react";
import { Field, KitInput } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { compareRentBuy } from "./calc";

function money(n: number, locale: string) {
  return new Intl.NumberFormat(locale === "da" ? "da-DK" : "en-US", {
    maximumFractionDigits: 0,
  }).format(n);
}

export function LejevsobTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [rentMonthly, setRentMonthly] = useState("12000");
  const [buyPrice, setBuyPrice] = useState("3000000");
  const [downPayment, setDownPayment] = useState("600000");
  const [rate, setRate] = useState("4");
  const [years, setYears] = useState("20");
  const [ownership, setOwnership] = useState("3500");
  const [appreciation, setAppreciation] = useState("2");

  const result = useMemo(() => {
    const num = (s: string) => {
      if (!s.trim()) return NaN;
      return Number(s.replace(",", "."));
    };
    return compareRentBuy({
      rentMonthly: num(rentMonthly),
      buyPrice: num(buyPrice),
      downPayment: num(downPayment),
      interestRatePct: num(rate),
      years: num(years),
      ownershipMonthly: num(ownership),
      appreciationPct: num(appreciation),
    });
  }, [
    rentMonthly,
    buyPrice,
    downPayment,
    rate,
    years,
    ownership,
    appreciation,
  ]);

  return (
    <div className="mx-auto grid max-w-3xl gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <Field label={da ? "Månedlig husleje" : "Monthly rent"}>
          <KitInput value={rentMonthly} onChange={(e) => setRentMonthly(e.target.value)} />
        </Field>
        <Field label={da ? "Købspris" : "Purchase price"}>
          <KitInput value={buyPrice} onChange={(e) => setBuyPrice(e.target.value)} />
        </Field>
        <Field label={da ? "Udbetaling" : "Down payment"}>
          <KitInput value={downPayment} onChange={(e) => setDownPayment(e.target.value)} />
        </Field>
        <Field label={da ? "Rente % p.a." : "Interest % / year"}>
          <KitInput value={rate} onChange={(e) => setRate(e.target.value)} />
        </Field>
        <Field label={da ? "År" : "Years"}>
          <KitInput value={years} onChange={(e) => setYears(e.target.value)} />
        </Field>
        <Field
          label={da ? "Ejerudgift pr. måned" : "Ownership cost / month"}
          hint={da ? "Skat, fællesudgifter, vedligehold m.m." : "Tax, fees, maintenance, etc."}
        >
          <KitInput value={ownership} onChange={(e) => setOwnership(e.target.value)} />
        </Field>
        <Field label={da ? "Værdistigning % p.a." : "Appreciation % / year"}>
          <KitInput
            value={appreciation}
            onChange={(e) => setAppreciation(e.target.value)}
          />
        </Field>
      </div>

      <div className="space-y-3 rounded-[12px] border border-border bg-surface p-4">
        {!result ? (
          <p className="text-sm text-muted">
            {da ? "Udfyld gyldige tal." : "Enter valid numbers."}
          </p>
        ) : (
          <>
            <p className="text-sm">
              {da ? "Månedlig ydelse (lån)" : "Monthly loan payment"}:{" "}
              <strong>{money(result.monthlyLoanPayment, locale)}</strong>
            </p>
            <p className="text-sm">
              {da ? "Samlet husleje betalt" : "Total rent paid"}:{" "}
              <strong>{money(result.totalRentPaid, locale)}</strong>
            </p>
            <p className="text-sm">
              {da ? "Samlet kontant ud ved køb" : "Total cash out if buying"}:{" "}
              <strong>{money(result.totalBuyCashOut, locale)}</strong>
            </p>
            <p className="text-sm">
              {da ? "Estimeret friværdi" : "Estimated equity"}:{" "}
              <strong>{money(result.homeEquity, locale)}</strong>
            </p>
            <p className="text-sm">
              {da ? "Nettoudgift leje" : "Net cost of renting"}:{" "}
              <strong>{money(result.rentNetCost, locale)}</strong>
            </p>
            <p className="text-sm">
              {da ? "Nettoudgift køb" : "Net cost of buying"}:{" "}
              <strong>{money(result.buyNetCost, locale)}</strong>
            </p>
            <p className="pt-2 text-sm font-medium">
              {result.better === "close"
                ? da
                  ? "I denne simple model lander leje og køb tæt på hinanden."
                  : "In this simple model, renting and buying land close together."
                : result.better === "buy"
                  ? da
                    ? "I denne simple model ser køb billigere ud. Det er ikke et købsråd."
                    : "In this simple model, buying looks cheaper. This is not buying advice."
                  : da
                    ? "I denne simple model ser leje billigere ud. Det er ikke et lejeråd."
                    : "In this simple model, renting looks cheaper. This is not rental advice."}
            </p>
          </>
        )}
        <p className="text-xs text-muted">
          {da
            ? "Grov illustration uden skat af friværdi, handelsomkostninger, inflation på husleje eller vedligeholdelsesrisiko. Ikke økonomisk rådgivning."
            : "Rough illustration without tax on equity, transaction costs, rent inflation, or maintenance risk. Not financial advice."}
        </p>
      </div>
    </div>
  );
}
