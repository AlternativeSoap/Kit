"use client";

type PinStarButtonProps = {
  pinned: boolean;
  label: string;
  title: string;
  /** Always visible when pinned; otherwise soft until hover/focus on fine pointers. */
  alwaysVisible?: boolean;
  onToggle: () => void;
};

/** Compact favorite star for search rows and settings. */
export function PinStarButton({
  pinned,
  label,
  title,
  alwaysVisible = false,
  onToggle,
}: PinStarButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pinned}
      title={title}
      className={`kit-pin-star inline-flex h-9 w-9 items-center justify-center rounded-full transition-[color,background-color,opacity,transform] duration-200 ease-out sm:h-8 sm:w-8 ${
        pinned
          ? "text-accent opacity-100"
          : alwaysVisible
            ? "text-muted/55 opacity-100 hover:bg-overlay hover:text-foreground"
            : "text-muted/50 opacity-100 hover:bg-overlay hover:text-foreground sm:opacity-0 sm:group-hover/row:opacity-100 sm:focus-visible:opacity-100"
      } ${pinned ? "hover:bg-accent-soft" : ""}`}
      onPointerDown={(event) => {
        // Keep search focus; avoid starting a row long-press.
        event.stopPropagation();
      }}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className={`h-[18px] w-[18px] transition-transform duration-200 ease-out ${
          pinned ? "scale-105" : "scale-100"
        }`}
      >
        <path
          d="M12 3.6 14.4 9l5.9.5-4.5 3.9 1.4 5.7L12 16.6 6.8 19.1l1.4-5.7L3.7 9.5 9.6 9 12 3.6Z"
          fill={pinned ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={pinned ? 0 : 1.35}
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
