"use client";

import { useEffect, useMemo, useState } from "react";
import { KitInput, primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

type Item = { id: string; text: string; done: boolean };

export function LocalListTool({
  storageKey,
  titleDa,
  titleEn,
}: {
  storageKey: string;
  titleDa: string;
  titleEn: string;
}) {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [items, setItems] = useState<Item[]>([]);
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setItems(JSON.parse(raw) as Item[]);
    } catch {
      setItems([]);
    }
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, ready, storageKey]);

  const visible = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.text.toLowerCase().includes(q));
  }, [filter, items]);

  function add() {
    const text = draft.trim();
    if (!text) return;
    setItems((current) => [
      { id: crypto.randomUUID(), text, done: false },
      ...current,
    ]);
    setDraft("");
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <p className="text-sm text-muted">
        {da
          ? `${titleDa} gemmes kun på denne enhed.`
          : `${titleEn} is stored only on this device.`}
      </p>
      <div className="flex gap-2">
        <KitInput
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") add();
          }}
          placeholder={da ? "Tilføj linje" : "Add a line"}
        />
        <button type="button" className={primaryBtnClass} onClick={add}>
          {da ? "Tilføj" : "Add"}
        </button>
      </div>
      <KitInput
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        placeholder={da ? "Søg i listen" : "Search the list"}
      />
      <ul className="divide-y divide-border rounded-[12px] border border-border">
        {visible.map((item) => (
          <li key={item.id} className="flex items-center gap-3 px-3 py-2.5">
            <input
              type="checkbox"
              checked={item.done}
              onChange={() =>
                setItems((current) =>
                  current.map((row) =>
                    row.id === item.id ? { ...row, done: !row.done } : row,
                  ),
                )
              }
            />
            <span
              className={`min-w-0 flex-1 text-sm ${
                item.done ? "text-muted line-through" : "text-foreground"
              }`}
            >
              {item.text}
            </span>
            <button
              type="button"
              className={secondaryBtnClass}
              onClick={() =>
                setItems((current) => current.filter((row) => row.id !== item.id))
              }
            >
              {da ? "Fjern" : "Remove"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function IndkobTool() {
  return (
    <LocalListTool
      storageKey="kit:indkob"
      titleDa="Indkøbslisten"
      titleEn="The shopping list"
    />
  );
}

export function TodoTool() {
  return (
    <LocalListTool
      storageKey="kit:todo"
      titleDa="Huskelisten"
      titleEn="The to-do list"
    />
  );
}

export function NoterTool() {
  return (
    <LocalListTool
      storageKey="kit:noter"
      titleDa="Noterne"
      titleEn="The notes"
    />
  );
}
