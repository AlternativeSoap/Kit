"use client";

import { forwardRef } from "react";
import { KitMark } from "@/components/KitMark";

type SearchFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  label?: string;
  compact?: boolean;
  id?: string;
  expanded?: boolean;
  activeDescendant?: string;
};

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(
  function SearchField(
    {
      value,
      onChange,
      onFocus,
      onBlur,
      onKeyDown,
      placeholder = "Search for a tool",
      label = "Search for a tool",
      compact = false,
      id = "kit-search",
      expanded = false,
      activeDescendant,
    },
    ref,
  ) {
    return (
      <div className="group relative w-full transition-transform duration-200 ease-out sm:focus-within:scale-[1.01]">
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        <div
          className={`kit-search-shell flex items-center rounded-[12px] border bg-surface transition-[border-color,box-shadow] duration-200 ease-out ${
            compact
              ? "gap-2 border-border px-2.5 py-2 sm:gap-3 sm:px-3 sm:py-2.5"
              : "gap-3 border-border px-4 py-3.5 shadow-sm sm:py-4"
          } focus-within:border-accent focus-within:shadow-[0_0_0_3px_var(--accent-soft)]`}
        >
          <KitMark
            className={`shrink-0 animate-[kit-mark-in_420ms_cubic-bezier(0.22,1,0.36,1)_both] ${
              compact ? "h-4 w-4 sm:h-5 sm:w-5" : "h-6 w-6"
            }`}
          />
          <input
            ref={ref}
            id={id}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            role="combobox"
            aria-autocomplete="list"
            aria-controls="kit-suggest"
            aria-expanded={expanded}
            aria-activedescendant={activeDescendant}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            onFocus={onFocus}
            onBlur={onBlur}
            onKeyDown={onKeyDown}
            className={`kit-search-input w-full min-w-0 border-0 bg-transparent text-foreground shadow-none ring-0 outline-none placeholder:text-muted focus:border-0 focus:shadow-none focus:ring-0 focus:outline-none focus-visible:border-0 focus-visible:shadow-none focus-visible:ring-0 focus-visible:outline-none ${
              compact
                ? "text-base leading-5"
                : "text-base leading-snug sm:text-[17px]"
            }`}
            style={{ outline: "none", boxShadow: "none" }}
          />
        </div>
      </div>
    );
  },
);
