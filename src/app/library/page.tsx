import type { Metadata } from "next";
import { Suspense } from "react";
import { LibraryCatalog } from "@/components/library/LibraryCatalog";
import { ToolChrome } from "@/components/tools/ToolChrome";
import { LocaleGate } from "@/i18n/LanguageProvider";
import { getRequestLocale } from "@/i18n/serverLocale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { getDictionary } = await import("@/i18n/dictionaries");
  const dictionary = getDictionary(locale);
  return {
    title: dictionary.library.title,
    description: dictionary.library.metaDescription,
  };
}

export default function LibraryPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-full min-h-dvh flex-1 flex-col overflow-x-clip">
          <div className="kit-chrome-skeleton sticky top-0 z-40 border-b border-border bg-background/90" />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10" />
        </div>
      }
    >
      <LibraryPageBody />
    </Suspense>
  );
}

async function LibraryPageBody() {
  const serverLocale = await getRequestLocale();

  return (
    <LocaleGate serverLocale={serverLocale}>
      <div className="flex min-h-full min-h-dvh flex-1 flex-col overflow-x-clip">
        <ToolChrome />
        <main className="kit-tool-enter mx-auto w-full max-w-5xl flex-1 px-3 py-4 pb-[calc(var(--kit-mobile-nav-space)+1rem)] sm:px-6 sm:py-10 sm:pb-10">
          <LibraryCatalog />
        </main>
      </div>
    </LocaleGate>
  );
}
