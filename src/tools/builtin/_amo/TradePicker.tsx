"use client";

import { useEffect, useState } from "react";
import { Field, KitSelect } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  AMO_TRADES,
  getTrade,
  readStoredTrade,
  writeStoredTrade,
  type AmoTrade,
  type AmoTradeId,
} from "./trades";

export function useAmoTrade() {
  const [tradeId, setTradeId] = useState<AmoTradeId>("general");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setTradeId(readStoredTrade());
    setHydrated(true);
  }, []);

  const setTrade = (id: AmoTradeId) => {
    setTradeId(id);
    writeStoredTrade(id);
  };

  return {
    tradeId,
    trade: getTrade(tradeId),
    setTrade,
    hydrated,
  };
}

export function TradePicker({
  tradeId,
  onChange,
}: {
  tradeId: AmoTradeId;
  onChange: (id: AmoTradeId) => void;
}) {
  const { locale } = useLanguage();
  const da = locale === "da";
  return (
    <Field
      label={da ? "Fag / branche" : "Trade / sector"}
      hint={
        da
          ? "Valget huskes i din browser og bruges i AMO-værktøjerne."
          : "Your choice is saved in the browser and used across AMO tools."
      }
    >
      <KitSelect
        value={tradeId}
        onChange={(e) => onChange(e.target.value as AmoTradeId)}
      >
        {AMO_TRADES.map((t) => (
          <option key={t.id} value={t.id}>
            {da ? t.nameDa : t.nameEn}
          </option>
        ))}
      </KitSelect>
    </Field>
  );
}

export function TradeSummary({ trade }: { trade: AmoTrade }) {
  const { locale } = useLanguage();
  const da = locale === "da";
  return (
    <p className="text-sm text-muted">
      {da ? trade.summaryDa : trade.summaryEn}
    </p>
  );
}
