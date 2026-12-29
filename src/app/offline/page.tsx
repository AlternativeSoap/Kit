"use client";

import { SearchShell } from "@/components/search/SearchShell";
import { MobileAppNav } from "@/components/MobileAppNav";
import { useDictionary } from "@/i18n/LanguageProvider";

export default function OfflinePage() {
  const dictionary = useDictionary();
  return (
    <main className="flex min-h-full min-h-dvh flex-1 flex-col px-4 pb-[calc(var(--kit-mobile-nav-space)+1.5rem)] pt-[max(1.5rem,env(safe-area-inset-top))]">
      <h1 className="font-serif text-3xl tracking-tight">
        {dictionary.offline.title}
      </h1>
      <p className="mt-2 max-w-xl text-sm text-muted">{dictionary.offline.body}</p>
      <div className="mt-6 max-w-xl">
        <SearchShell variant="compact" />
      </div>
      <MobileAppNav />
    </main>
  );
}
