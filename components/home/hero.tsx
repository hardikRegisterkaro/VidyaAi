"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { InteractiveGrid } from "@/components/interactive-grid";
import type { QuickSuggestion } from "@/lib/data";
import type { Stats } from "@/lib/types";

const categorySuggestions: QuickSuggestion[] = [
  { label: "Agents", meta: "CATEGORY", href: "/ai-agents" },
  { label: "LLMs", meta: "CATEGORY", href: "/large-language-models" },
  { label: "SLMs", meta: "CATEGORY", href: "/small-language-models" },
  { label: "Platforms", meta: "CATEGORY", href: "/ai-platforms" },
];

const trustSignals = [
  {
    label: "Independently Verified",
    path: (
      <>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    label: "Enterprise-Grade Only",
    path: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    label: "Trusted by Industry Leaders",
    path: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      </>
    ),
  },
  {
    label: "Benchmark-Backed Rankings",
    path: (
      <>
        <path d="M3 3v18h18" />
        <path d="M18 17V9" />
        <path d="M13 17V5" />
        <path d="M8 17v-3" />
      </>
    ),
  },
];

/** Counts up to `value` once the strip scrolls into view. */
function StatValue({
  value,
  suffix = "",
  accent = false,
}: {
  value: number;
  suffix?: string;
  accent?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const duration = 1100;
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          node.textContent = `${Math.round(value * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value, suffix]);

  return (
    <div
      ref={ref}
      className={`text-[30px] sm:text-[32px] leading-none font-bold tracking-[-0.035em] tabular-nums ${
        accent ? "text-brand-light" : "text-white"
      }`}
    >
      {value}
      {suffix}
    </div>
  );
}

export function Hero({
  stats,
  suggestions,
}: {
  stats: Stats;
  suggestions: QuickSuggestion[];
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const heroRef = useRef<HTMLElement>(null);

  /* --------------------------------------------------------- type-ahead */

  const trimmed = query.trim();
  const rows = trimmed
    ? suggestions
        .filter((s) => s.label.toLowerCase().includes(trimmed.toLowerCase()))
        .slice(0, 5)
    : categorySuggestions;
  const showSuggest = focused && rows.length > 0;

  const submit = () => {
    if (trimmed) router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const scrollToCategories = () => {
    const el = document.getElementById("categories");
    if (!el) return;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 70,
      behavior: "smooth",
    });
  };

  const statCells = [
    { value: stats.totalAiProducts, suffix: "+", label: "AI Products" },
    { value: stats.totalCategories, suffix: "", label: "Categories" },
    { value: stats.totalVendorSolutions, suffix: "+", label: "Vendors" },
    { value: 100, suffix: "%", label: "Enterprise-Ready", accent: true },
  ];

  return (
    <header
      ref={heroRef}
      id="top"
      // Just under a full viewport: enough to own the screen, while letting the
      // next section peek in as a scroll cue rather than leaving dead air.
      className="font-display relative min-h-[620px] lg:min-h-[calc(90vh-3.5rem)] flex flex-col px-5 sm:px-10 pt-14"
      style={{
        background:
          "linear-gradient(152deg, #08204d 0%, #0d2f6b 52%, #14508f 100%)",
      }}
    >
      {/*
        Decoration lives in its own clipped layer. The header itself must NOT
        clip, or the search suggestions get cut off at the hero's bottom edge.
      */}
      <InteractiveGrid containerRef={heroRef}>
        <div
          className="absolute -top-[180px] left-[8%] w-[720px] h-[620px] blur-[10px] animate-glow-drift"
          style={{
            background:
              "radial-gradient(circle, rgba(83,150,255,.22), transparent 66%)",
          }}
        />
        <div
          className="absolute -bottom-[240px] -right-[60px] w-[660px] h-[560px] animate-glow-drift-slow"
          style={{
            background:
              "radial-gradient(circle, rgba(43,232,255,.1), transparent 68%)",
          }}
        />
      </InteractiveGrid>

      {/* Content sits above the decoration layer and owns its own stacking order. */}
      <div className="relative z-10 max-w-[1240px] w-full mx-auto flex-1 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center text-center pt-6 pb-11">
          <div className="inline-flex items-center gap-2.5 pl-3 pr-3.5 py-1.5 rounded-full bg-white/[.07] border border-white/[.14] backdrop-blur-sm animate-rise-in">
            <span className="w-[6px] h-[6px] rounded-full bg-[#57a0ff] animate-blink" />
            <span className="text-[11.5px] font-semibold tracking-[.06em] uppercase whitespace-nowrap text-white/75">
              The Enterprise AI Marketplace
            </span>
          </div>

          <h1 className="mt-7 text-[34px] sm:text-[46px] lg:text-[60px] leading-[1.04] tracking-[-0.035em] font-bold text-white">
            {["Discover", "&", "Deploy"].map((word, i) => (
              <span
                key={word}
                className="inline-block animate-rise-in"
                style={{ animationDelay: `${0.06 + i * 0.07}s` }}
              >
                {word}
                {i < 2 ? " " : ""}
              </span>
            ))}
            <br />
            {["AI", "That"].map((word, i) => (
              <span
                key={word}
                className="inline-block animate-rise-in"
                style={{ animationDelay: `${0.27 + i * 0.07}s` }}
              >
                {word}&nbsp;
              </span>
            ))}
            <span
              className="inline-block relative text-brand-light animate-rise-in"
              style={{ animationDelay: "0.41s" }}
            >
              Works
              <span
                aria-hidden
                className="absolute left-0 right-0 -bottom-[.02em] h-[3px] rounded-full origin-center animate-wipe-in"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(107,167,255,0), #6ba7ff, rgba(107,167,255,0))",
                }}
              />
            </span>
          </h1>

          <p
            className="mt-6 max-w-[520px] text-[15.5px] sm:text-base leading-[1.65] text-[#dce8fb]/70 animate-rise-in"
            style={{ animationDelay: "0.5s" }}
          >
            The definitive marketplace for enterprise AI — agents, foundation
            models, and platforms, all in one place.
          </p>

          {/*
            `animate-rise-in` makes this its own stacking context, so it needs an
            explicit z-index — otherwise the trust row below paints over the
            open suggestion panel.
          */}
          <div
            className="relative z-30 mt-9 w-full max-w-[560px] text-left animate-rise-in"
            style={{ animationDelay: "0.6s" }}
          >
            <form
              onSubmit={(event) => {
                event.preventDefault();
                submit();
              }}
              className={`flex items-center gap-3 pl-[18px] pr-1.5 py-1.5 rounded-[14px] border backdrop-blur-sm transition-[background,border-color,box-shadow] duration-300 ${
                focused
                  ? "bg-white/[.13] border-[rgba(160,200,255,.55)] shadow-[0_0_0_4px_rgba(90,150,255,.14)]"
                  : "bg-white/[.07] border-white/[.16]"
              }`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,.62)"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setFocused(true)}
                // Delayed so a click on a suggestion registers before unmount.
                onBlur={() => window.setTimeout(() => setFocused(false), 120)}
                placeholder="Search agents, models, platforms..."
                aria-label="Search agents, models, platforms"
                className="flex-1 min-w-0 h-[40px] border-0 outline-none bg-transparent text-white placeholder:text-white/40 text-[14px] font-medium"
              />
              <button
                type="submit"
                className="h-[40px] px-5 rounded-[10px] bg-brand text-white text-[13.5px] font-semibold cursor-pointer transition-[background,transform] duration-200 hover:bg-brand-strong hover:-translate-y-px active:translate-y-0"
              >
                Search
              </button>
            </form>

            {showSuggest && (
              <div className="absolute top-[calc(100%+10px)] left-0 right-0 z-20 p-2 rounded-xl bg-white border border-[#e4e9f2] shadow-[0_24px_60px_-18px_rgba(4,20,50,.5)] animate-rise-in">
                <div className="px-3 pt-2 pb-2.5 text-[10.5px] font-bold tracking-[.12em] text-[#93a3bb]">
                  {trimmed ? "MATCHING LISTINGS" : "BROWSE BY CATEGORY"}
                </div>
                <div className="flex flex-col">
                  {rows.map((row) => (
                    <button
                      key={row.href}
                      type="button"
                      onMouseDown={() => router.push(row.href)}
                      className="flex items-center justify-between gap-3 px-3 py-[11px] rounded-lg text-left cursor-pointer transition-colors duration-150 hover:bg-[#f1f5fd]"
                    >
                      <span className="text-sm font-semibold text-ink">
                        {row.label}
                      </span>
                      <span className="text-[11px] font-bold tracking-[.06em] text-[#93a3bb]">
                        {row.meta}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            className="mt-8 flex items-center justify-center flex-wrap gap-x-7 gap-y-2.5 whitespace-nowrap animate-fade-in"
            style={{ animationDelay: "0.76s" }}
          >
            {trustSignals.map((signal) => (
              <div key={signal.label} className="flex items-center gap-2">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#6ba7ff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-80"
                  aria-hidden
                >
                  {signal.path}
                </svg>
                <span className="text-[12.5px] font-medium text-[#d6e5fa]/70">
                  {signal.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-2 md:grid-cols-[repeat(4,1fr)_auto] items-stretch border-t border-white/[.1] animate-fade-in"
          style={{ animationDelay: "0.92s" }}
        >
          {statCells.map((cell, index) => (
            <div
              key={cell.label}
              className={`flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-1 sm:gap-2.5 px-3 sm:px-4 py-5 sm:py-6 text-center transition-colors duration-300 hover:bg-white/[.04] ${
                index > 0 ? "md:border-l md:border-white/[.08]" : ""
              }`}
            >
              <StatValue
                value={cell.value}
                suffix={cell.suffix}
                accent={cell.accent}
              />
              <div className="text-[12px] font-medium sm:whitespace-nowrap text-[#cedef8]/55">
                {cell.label}
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={scrollToCategories}
            className="hidden md:flex items-center gap-2.5 pl-7 pr-1 py-6 border-l border-white/[.08] text-[#d6e5fa]/45 text-[10.5px] font-semibold tracking-[.16em] whitespace-nowrap cursor-pointer transition-colors duration-[250ms] hover:text-white"
          >
            SCROLL
            <span className="grid place-items-center w-[28px] h-[28px] rounded-full border border-white/[.18] animate-nudge">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
