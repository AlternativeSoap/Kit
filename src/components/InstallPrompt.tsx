"use client";

import { useEffect, useRef, useState } from "react";
import { primaryBtnClass, secondaryBtnClass } from "@/components/tools/ui";
import { useDictionary } from "@/i18n/LanguageProvider";
import {
  dismissInstallPrompt,
  isKitInstalled,
  isMobileBrowser,
  wasInstallPromptDismissed,
  type BeforeInstallPromptEvent,
} from "@/lib/installPrompt";

/**
 * On mobile browsers (not already installed), gently ask to add Kit
 * to the home screen after a short delay.
 */
export function InstallPrompt() {
  const dictionary = useDictionary();
  const t = dictionary.personal;
  const [open, setOpen] = useState(false);
  const [showHowTo, setShowHowTo] = useState(false);
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [ios, setIos] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isKitInstalled() || !isMobileBrowser() || wasInstallPromptDismissed()) {
      return;
    }

    setIos(/iPhone|iPad|iPod/i.test(navigator.userAgent));

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setOpen(false);
      setDeferred(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);

    const timer = window.setTimeout(() => setOpen(true), 2200);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = dialogRef.current;
    const focusable = root?.querySelectorAll<HTMLElement>(
      "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
    );
    focusable?.[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close(true);
        return;
      }
      if (event.key !== "Tab" || !focusable || focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, showHowTo]);

  if (!open) return null;

  function close(permanent: boolean) {
    if (permanent) dismissInstallPrompt();
    setOpen(false);
  }

  async function accept() {
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      setDeferred(null);
      if (choice.outcome === "accepted") {
        setOpen(false);
        return;
      }
      close(true);
      return;
    }
    setShowHowTo(true);
  }

  return (
    <div
      ref={dialogRef}
      className="fixed inset-x-0 bottom-0 z-[60] px-3 pb-[calc(var(--kit-mobile-nav-space)+0.75rem)] pt-2 sm:pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="kit-install-title"
      aria-describedby="kit-install-body"
    >
      <div className="mx-auto max-w-lg rounded-[16px] border border-border bg-surface p-4 shadow-suggest">
        <h2
          id="kit-install-title"
          className="text-base font-semibold text-foreground"
        >
          {t.installAskTitle}
        </h2>
        <p id="kit-install-body" className="mt-1.5 text-sm text-muted">
          {showHowTo
            ? ios
              ? t.homeScreenIos
              : t.homeScreenAndroid
            : t.installAskBody}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {showHowTo ? (
            <button
              type="button"
              className={primaryBtnClass}
              onClick={() => close(true)}
            >
              {t.installAskGotIt}
            </button>
          ) : (
            <>
              <button
                type="button"
                className={primaryBtnClass}
                onClick={() => void accept()}
              >
                {deferred ? t.homeScreenInstall : t.installAskYes}
              </button>
              <button
                type="button"
                className={secondaryBtnClass}
                onClick={() => close(true)}
              >
                {t.installAskLater}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
