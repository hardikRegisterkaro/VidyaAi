import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** `1000000` → `1,000,000`. Context windows are rendered with separators. */
export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

/** `1000000` → `1M`. Used where a full context window would crowd a card. */
export function formatCompact(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (value >= 1_000) {
    const k = value / 1_000;
    return `${Number.isInteger(k) ? k : k.toFixed(0)}K`;
  }
  return String(value);
}

/** Two-letter square avatar used on model, platform, and vendor cards. */
export function initials(name: string): string {
  return name.slice(0, 2).toUpperCase();
}
