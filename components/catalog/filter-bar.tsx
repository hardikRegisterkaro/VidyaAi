"use client";

import { useState } from "react";

/** Frosted control strip that pins below the site header as results scroll. */
export function FilterBar({ children }: { children: React.ReactNode }) {
  return (
    <section className="sticky top-14 z-40 border-b border-[#e8edf5] bg-white/[.92] px-5 sm:px-10 py-4 backdrop-blur-md backdrop-saturate-150">
      <div className="max-w-[1240px] mx-auto flex items-center gap-3 sm:gap-4 flex-wrap">
        {children}
      </div>
    </section>
  );
}

export function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={`flex items-center gap-2.5 flex-1 min-w-[240px] h-11 px-4 rounded-[10px] border transition-[border-color,box-shadow,background] duration-[250ms] ${
        focused
          ? "bg-white border-brand shadow-[0_0_0_4px_rgba(47,107,246,.14)]"
          : "bg-[#f2f5fa] border-[#e0e7f2]"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7a8ba5"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        aria-label={placeholder.replace(/\.\.\.$/, "")}
        className="flex-1 min-w-0 border-0 outline-none bg-transparent text-ink text-sm font-medium placeholder:text-[#7a8ba5]"
      />
    </div>
  );
}

export function FilterPill({
  active,
  onClick,
  children,
  count,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  /** Optional tally rendered after the label. */
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-[15px] py-[9px] border rounded-full text-[12.5px] font-bold cursor-pointer transition-all duration-200 ${
        active
          ? "bg-[#12305e] text-white border-[#12305e]"
          : "bg-white text-ink-soft border-[#dde5f0] hover:border-[#b9cdf3]"
      }`}
    >
      {children}
      {count !== undefined && (
        <span className={active ? "text-white/60" : "text-[#9aabc4]"}>
          {count}
        </span>
      )}
    </button>
  );
}

export function FilterSelect({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  label: string;
}) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 appearance-none rounded-[10px] border border-[#e0e7f2] bg-[#f2f5fa] pl-4 pr-9 text-[13px] font-semibold text-ink-soft outline-none transition-[border-color,box-shadow] duration-200 focus:border-brand focus:shadow-[0_0_0_4px_rgba(47,107,246,.14)]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7a8ba5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
        aria-hidden
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

export function ResultCount({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[12.5px] font-semibold whitespace-nowrap text-[#7a8ba5]">
      {children}
    </div>
  );
}
