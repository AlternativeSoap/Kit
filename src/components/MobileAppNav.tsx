"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useDictionary } from "@/i18n/LanguageProvider";

type TabId = "search" | "library" | "settings";

function IconSearch({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.25 : 1.75}
      aria-hidden
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16.2 16.2 20 20" strokeLinecap="round" />
    </svg>
  );
}

function IconLibrary({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.25 : 1.75}
      aria-hidden
    >
      <path
        d="M5 5.5h4.5v13H5zM10.5 5.5H15v13h-4.5zM16 5.5h3v13h-3z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconSettings({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2.25 : 1.75}
      aria-hidden
    >
      <circle cx="12" cy="12" r="3.25" />
      <path
        d="M12 3.5v2.2M12 18.3v2.2M4.9 6.4l1.6 1.5M17.5 16.1l1.6 1.5M3.5 12h2.2M18.3 12h2.2M4.9 17.6l1.6-1.5M17.5 7.9l1.6-1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function tabFromPath(pathname: string): TabId {
  if (pathname.startsWith("/settings")) return "settings";
  if (pathname.startsWith("/library")) return "library";
  if (pathname === "/" || pathname === "") return "search";
  // Tool pages: keep Library highlighted so back-nav feels consistent.
  if (pathname.startsWith("/t/")) return "library";
  return "search";
}

/** Phone-only bottom tabs for the installed / mobile web app shell. */
export function MobileAppNav() {
  const pathname = usePathname() || "/";
  const dictionary = useDictionary();
  const [overlayOpen, setOverlayOpen] = useState(false);
  const active = tabFromPath(pathname);

  useEffect(() => {
    const sync = () => {
      setOverlayOpen(
        document.documentElement.dataset.kitOverlayOpen === "1",
      );
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-kit-overlay-open"],
    });
    return () => observer.disconnect();
  }, []);

  if (overlayOpen) return null;

  const tabs: {
    id: TabId;
    href: string;
    label: string;
    icon: (props: { active: boolean }) => ReactNode;
  }[] = [
    {
      id: "search",
      href: "/",
      label: dictionary.nav.search,
      icon: IconSearch,
    },
    {
      id: "library",
      href: "/library",
      label: dictionary.nav.library,
      icon: IconLibrary,
    },
    {
      id: "settings",
      href: "/settings",
      label: dictionary.nav.settings,
      icon: IconSettings,
    },
  ];

  return (
    <nav
      className="kit-mobile-nav"
      aria-label={dictionary.nav.label}
    >
      <ul className="mx-auto flex max-w-lg items-stretch justify-around gap-1 px-2">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          const Icon = tab.icon;
          return (
            <li key={tab.id} className="min-w-0 flex-1">
              <Link
                href={tab.href}
                aria-current={isActive ? "page" : undefined}
                className={`kit-mobile-nav-tab flex flex-col items-center justify-center gap-0.5 rounded-[12px] px-2 py-1.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-muted hover:bg-overlay hover:text-foreground"
                }`}
              >
                <Icon active={isActive} />
                <span className="truncate">{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
