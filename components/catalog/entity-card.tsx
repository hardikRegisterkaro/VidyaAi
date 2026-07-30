"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { tiltHandlers } from "@/components/tilt";

/**
 * The catalog card shared by use cases, models, and platforms. Accent colour
 * drives the top bar, icon tile, rank digits, and arrow chip on hover.
 */
export function EntityCard({
  href,
  color,
  tint,
  rank,
  label,
  title,
  body,
  tile,
  chips,
  footerLeft,
}: {
  href: string;
  color: string;
  tint: string;
  /** Zero-padded position, e.g. "03". */
  rank: string;
  /** Uppercase eyebrow above the title. */
  label: string;
  title: string;
  body: string;
  /** Icon or initials rendered in the 50px tile. */
  tile: ReactNode;
  /** Optional spec pills under the body. */
  chips?: string[];
  footerLeft: ReactNode;
}) {
  return (
    <Link
      href={href}
      {...tiltHandlers<HTMLAnchorElement>()}
      style={{ "--cc": color, "--cc-tint": tint } as CSSProperties}
      className="group relative overflow-hidden flex flex-col min-h-[288px] p-[26px] bg-white border border-[#e8e0d5] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-[#d5bf9b] hover:shadow-[0_28px_54px_-26px_rgba(52,33,20,.34)] hover:z-[2]"
    >
      <span
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--cc)] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
      />

      <div className="flex items-start justify-between gap-3">
        <div className="grid place-items-center w-[50px] h-[50px] shrink-0 bg-[var(--cc-tint)] text-[var(--cc)] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:text-white">
          {tile}
        </div>
        <span
          aria-hidden
          className="text-[46px] leading-[.9] font-extrabold tracking-[-0.05em] text-[#f0e9de] transition-[color,opacity] duration-300 group-hover:text-[var(--cc)] group-hover:opacity-[.24]"
        >
          {rank}
        </span>
      </div>

      <div className="mt-5 text-[11px] font-extrabold tracking-[.12em] text-[#79654f] truncate">
        {label}
      </div>
      <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-ink line-clamp-2">
        {title}
      </h3>

      <div className="pb-4">
        <p className="mt-2.5 text-[13.5px] leading-[1.62] text-ink-muted line-clamp-3">
          {body}
        </p>
        {chips && chips.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="px-2 py-0.5 rounded-md border border-[#e8e0d5] bg-[#faf7f2] text-[11px] font-semibold text-ink-soft"
              >
                {chip}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-auto pt-[18px] flex items-center justify-between gap-3 border-t border-hairline-soft">
        <span className="text-[11.5px] font-bold tracking-[.02em] text-ink-soft truncate">
          {footerLeft}
        </span>
        <span className="grid place-items-center shrink-0 w-[34px] h-[34px] bg-white text-brand border border-[#e3d9cb] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:border-[var(--cc)] group-hover:text-white">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:translate-x-[3px]"
            aria-hidden
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

/** Dashed panel shown when filters exclude everything. */
export function EmptyState({
  title,
  description,
  onReset,
}: {
  title: string;
  description: string;
  onReset: () => void;
}) {
  return (
    <div className="max-w-[560px] mx-auto mt-2 p-[38px] border border-dashed border-[#dccfbc] bg-[#fdfbf7] text-center">
      <h3 className="text-[17px] font-bold tracking-[-0.01em] text-ink">
        {title}
      </h3>
      <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
        {description}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-[18px] px-5 py-[11px] bg-brand text-white text-[13px] font-bold cursor-pointer transition-colors duration-200 hover:bg-brand-strong"
      >
        Reset filters
      </button>
    </div>
  );
}

/** Wrapper around the results grid. */
export function CatalogGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-canvas px-5 sm:px-10 pt-11 pb-[76px] min-h-[520px]">
      <div className="max-w-[1240px] mx-auto">{children}</div>
    </section>
  );
}
