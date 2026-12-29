"use client";

import { useEffect, useState } from "react";
import { Field, KitInput, primaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

type Reminder = { id: string; text: string; at: string };

export function PaamindelserTool() {
  const { locale } = useLanguage();
  const da = locale === "da";
  const [items, setItems] = useState<Reminder[]>([]);
  const [text, setText] = useState("");
  const [at, setAt] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("kit:reminders");
      if (raw) setItems(JSON.parse(raw) as Reminder[]);
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("kit:reminders", JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const now = Date.now();
      for (const item of items) {
        const when = Date.parse(item.at);
        if (!Number.isFinite(when)) continue;
        if (when <= now && when > now - 60_000) {
          if (Notification.permission === "granted") {
            new Notification(da ? "Kit-påmindelse" : "Kit reminder", {
              body: item.text,
            });
          }
        }
      }
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [da, items]);

  async function add() {
    if (!text.trim() || !at) return;
    if (Notification.permission === "default") {
      await Notification.requestPermission();
    }
    if (Notification.permission !== "granted") {
      setNote(
        da
          ? "Påmindelsen er gemt, men browseren må ikke vise varsler."
          : "The reminder is saved, but the browser is not allowed to show alerts.",
      );
    } else {
      setNote("");
    }
    setItems((current) => [
      { id: crypto.randomUUID(), text: text.trim(), at },
      ...current,
    ]);
    setText("");
  }

  return (
    <div className="mx-auto max-w-xl space-y-4">
      <p className="text-sm text-muted">
        {da
          ? "Påmindelser virker, mens Kit er åben i browseren. De er ikke en kalender-app med baggrundsvarsler."
          : "Reminders work while Kit is open in the browser. They are not background calendar alerts."}
      </p>
      <Field label={da ? "Tekst" : "Text"}>
        <KitInput value={text} onChange={(event) => setText(event.target.value)} />
      </Field>
      <Field label={da ? "Tidspunkt" : "When"}>
        <KitInput
          type="datetime-local"
          value={at}
          onChange={(event) => setAt(event.target.value)}
        />
      </Field>
      <button type="button" className={primaryBtnClass} onClick={() => void add()}>
        {da ? "Gem påmindelse" : "Save reminder"}
      </button>
      {note ? <p className="text-sm text-foreground">{note}</p> : null}
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="rounded-[10px] border border-border px-3 py-2 text-sm"
          >
            <span className="font-medium">{item.text}</span>
            <span className="mt-0.5 block text-muted">{item.at.replace("T", " ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
