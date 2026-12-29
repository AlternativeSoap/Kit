"use client";

import { secondaryBtnClass } from "@/components/tools/ui";
import { useLanguage } from "@/i18n/LanguageProvider";

type Dir = "up" | "down" | "left" | "right";

/** On-screen direction pad for phones when keyboard controls are awkward. */
export function DPad({
  onDir,
  className = "",
}: {
  onDir: (dir: Dir) => void;
  className?: string;
}) {
  const { locale } = useLanguage();
  const da = locale === "da";
  return (
    <div
      className={`mx-auto grid w-44 grid-cols-3 gap-2 ${className}`}
      role="group"
      aria-label={da ? "Retningsknapper" : "Direction pad"}
    >
      <span />
      <Pad label="▲" ariaLabel={da ? "Op" : "Up"} onPress={() => onDir("up")} />
      <span />
      <Pad
        label="◀"
        ariaLabel={da ? "Venstre" : "Left"}
        onPress={() => onDir("left")}
      />
      <Pad
        label="▼"
        ariaLabel={da ? "Ned" : "Down"}
        onPress={() => onDir("down")}
      />
      <Pad
        label="▶"
        ariaLabel={da ? "Højre" : "Right"}
        onPress={() => onDir("right")}
      />
    </div>
  );
}

function Pad({
  label,
  ariaLabel,
  onPress,
}: {
  label: string;
  ariaLabel: string;
  onPress: () => void;
}) {
  return (
    <button
      type="button"
      className={`${secondaryBtnClass} px-0 py-3 text-base`}
      aria-label={ariaLabel}
      onPointerDown={(e) => {
        e.preventDefault();
        onPress();
      }}
    >
      {label}
    </button>
  );
}
