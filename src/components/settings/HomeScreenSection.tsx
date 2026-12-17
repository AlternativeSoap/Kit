"use client";

import { useEffect, useState } from "react";
import { primaryBtnClass } from "@/components/tools/ui";
import { useDictionary } from "@/i18n/LanguageProvider";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

/** Short home-screen install help. Optional Chrome install prompt when available. */
export function HomeScreenSection() {
  const dictionary = useDictionary();
  const t = dictionary.personal;
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      // iOS Safari
      ("standalone" in navigator &&
        Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    setInstalled(standalone);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  }

  return (
    <section className="mt-10 space-y-3 border-t border-border pt-8">
      <h2 className="text-sm font-medium">{t.homeScreenTitle}</h2>
      <p className="text-xs text-muted sm:text-sm">{t.homeScreenHelp}</p>
      {installed ? (
        <p className="text-sm text-foreground">{t.homeScreenInstalled}</p>
      ) : (
        <ul className="space-y-2 text-sm text-foreground">
          <li>{t.homeScreenIos}</li>
          <li>{t.homeScreenAndroid}</li>
        </ul>
      )}
      {deferred && !installed ? (
        <button type="button" className={primaryBtnClass} onClick={install}>
          {t.homeScreenInstall}
        </button>
      ) : null}
    </section>
  );
}
