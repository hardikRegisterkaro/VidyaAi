import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** `1000000` → `1,000,000`. Context windows are rendered with separators. */
export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

/** Two-letter square avatar used on model, platform, and vendor cards. */
export function initials(name: string): string {
  return name.slice(0, 2).toUpperCase();
}
