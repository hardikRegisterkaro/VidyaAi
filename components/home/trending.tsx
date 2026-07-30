"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useRef, useState } from "react";

import { Reveal } from "@/components/reveal";
import type { TrendingItem } from "@/lib/types";

/** Accent + tint per category, matching the category cards above. */
const palette: Record<
  TrendingItem["category"],
  { color: string; tint: string }
> = {
  agent: { color: "#8a6127", tint: "#f6ebd8" },
  llm: { color: "#8a5a3c", tint: "#f3e7dc" },
  slm: { color: "#6e7a46", tint: "#eef0e0" },
  platform: { color: "#b5772b", tint: "#faeedc" },
};

const meta: Record<
  TrendingItem["category"],
  { tag: string; plural: string; sentence: string; segment: string }
> = {
  agent: {
    tag: "Agent",
    plural: "Agents",
    // Used mid-sentence, so ordinary nouns lowercase but acronyms keep their case.
    sentence: "agents",
    segment: "ai-agents",
  },
  llm: {
    tag: "LLM",
    plural: "LLMs",
    sentence: "LLMs",
    segment: "large-language-models",
  },
  slm: {
    tag: "SLM",
    plural: "SLMs",
    sentence: "SLMs",
    segment: "small-language-models",
  },
  platform: {
    tag: "Platform",
    plural: "Platforms",
    sentence: "platforms",
    segment: "ai-platforms",
  },
};

/** The upward-trend glyph used in the heading and on every card footer. */
function TrendGlyph({
  size,
  stroke,
  width = 2.2,
}: {
  size: number;
  stroke: string;
  width?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 7 13.5 15.5l-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  );
}

function RailButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid place-items-center w-10 h-10 border border-[#e3d9cb] bg-white cursor-pointer transition-all duration-200 hover:bg-[#f7f1e8] hover:border-[#c9ae85]"
    >
      {children}
    </button>
  );
}

export function Trending({ items }: { items: TrendingItem[] }) {
  const [active, setActive] = useState<TrendingItem["category"] | "all">("all");
  const railRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  // Only offer chips for categories that actually appear in the set.
  const present = (["agent", "llm", "slm", "platform"] as const).filter(
    (kind) => items.some((item) => item.category === kind),
  );
  const visible =
    active === "all" ? items : items.filter((item) => item.category === active);

  const resultLabel =
    active === "all"
      ? "Top-rated picks across all categories"
      : `Top-rated ${meta[active].sentence}`;

  const scrollRail = (direction: 1 | -1) =>
    railRef.current?.scrollBy({ left: direction * 632, behavior: "smooth" });

  /** Keeps the first and last card aligned with the 1240px content column. */
  const railEdge = "max(40px, calc((100vw - 1240px) / 2 + 40px))";

  return (
    <section className="font-display bg-white pt-20 pb-[88px]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
            <div>
              <div className="flex items-center gap-2.5">
                <TrendGlyph size={18} stroke="#8a6127" />
                <h2 className="text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.03em] font-extrabold text-ink">
                  Trending Now
                </h2>
              </div>
              <p className="mt-2.5 text-sm font-medium text-ink-muted">
                {resultLabel}
              </p>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-1.5 flex-wrap">
                {(["all", ...present] as const).map((key) => {
                  const on = active === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActive(key)}
                      className={`px-4 py-2.5 border rounded-full text-[12.5px] font-bold cursor-pointer transition-all duration-200 ${
                        on
                          ? "bg-[#3f2917] text-white border-[#3f2917]"
                          : "bg-white text-ink-soft border-[#e3d9cb] hover:border-[#c9ae85]"
                      }`}
                    >
                      {key === "all" ? "All" : meta[key].plural}
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex gap-2">
                <RailButton
                  label="Scroll trending list left"
                  onClick={() => scrollRail(-1)}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3f2917"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </RailButton>
                <RailButton
                  label="Scroll trending list right"
                  onClick={() => scrollRail(1)}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3f2917"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </RailButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={railRef}
        className="no-scrollbar mt-[34px] flex gap-5 overflow-x-auto snap-x pt-1.5 pb-[30px]"
        style={{
          paddingLeft: railEdge,
          paddingRight: railEdge,
          // Snap alignment ignores padding, so without matching scroll-padding
          // the rail snaps the first card flush to the viewport edge.
          scrollPaddingLeft: railEdge,
          scrollPaddingRight: railEdge,
        }}
      >
        {visible.map((item, index) => {
          const kind = meta[item.category];
          const { color, tint } = palette[item.category];

          return (
            <Link
              key={`${item.category}-${item.id}`}
              href={`/${kind.segment}/${item.id}`}
              style={{ "--cc": color, "--cc-tint": tint } as CSSProperties}
              className="group relative overflow-hidden flex-[0_0_306px] snap-start flex flex-col bg-white border border-[#e8e0d5] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-[#d5bf9b] hover:shadow-[0_28px_54px_-26px_rgba(52,33,20,.34)] hover:-translate-y-1.5"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--cc)] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between gap-3 px-5 pt-5">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="grid place-items-center shrink-0 w-10 h-10 text-base font-extrabold tracking-[-0.02em] bg-[var(--cc-tint)] text-[var(--cc)] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:text-white">
                    {item.companyName.charAt(0).toUpperCase()}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[14.5px] font-bold tracking-[-0.015em] text-ink truncate">
                      {item.name}
                    </span>
                    <span className="block mt-0.5 text-[11.5px] font-semibold text-[#79654f]">
                      {item.companyName}
                    </span>
                  </span>
                </div>
                <span className="text-[30px] leading-[.9] font-extrabold tracking-[-0.05em] text-[#f0e9de] transition-[color,opacity] duration-300 group-hover:text-[var(--cc)] group-hover:opacity-[.24]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="px-5 pt-4 pb-5 text-[13.5px] leading-[1.6] text-ink-muted">
                {item.shortDescription}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 px-5 py-[13px] border-t border-hairline-soft bg-[#fdfbf7]">
                <span className="inline-flex items-center gap-[7px] text-[11px] font-extrabold tracking-[.07em] text-[#79654f]">
                  <TrendGlyph size={13} stroke={color} width={2.4} />
                  TRENDING · {kind.tag.toUpperCase()}
                </span>
                <span className="grid place-items-center shrink-0 w-8 h-8 bg-white text-brand border border-[#e3d9cb] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:border-[var(--cc)] group-hover:text-white">
                  <svg
                    width="15"
                    height="15"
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
        })}
      </div>
    </section>
  );
}
