"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { SearchField } from "@/components/catalog/filter-bar";
import { CELL } from "@/components/interactive-grid";
import { initials } from "@/lib/utils";
import type { SearchHit } from "@/lib/data";

const lightGrid =
  "linear-gradient(rgba(89,59,39,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(89,59,39,.045) 1px, transparent 1px)";

/** Accent per result type, matching the catalog cards. */
const accents: Record<string, { color: string; tint: string }> = {
  "AI Agent": { color: "#8a6127", tint: "#f6ebd8" },
  LLM: { color: "#8a5a3c", tint: "#f3e7dc" },
  SLM: { color: "#6e7a46", tint: "#eef0e0" },
  Platform: { color: "#b5772b", tint: "#faeedc" },
};

const shortcuts = [
  { label: "AI Agents", href: "/ai-agents" },
  { label: "LLMs", href: "/large-language-models" },
  { label: "SLMs", href: "/small-language-models" },
  { label: "AI Platforms", href: "/ai-platforms" },
];

/** Wraps every case-insensitive occurrence of `query` in a <mark>. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;

  const parts = text.split(
    new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"),
  );
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={i}
            className="bg-[#f0dfc0] text-brand-strong rounded-[3px] px-0.5"
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function SearchResults({
  query,
  hits,
}: {
  query: string;
  hits: SearchHit[];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState(query);
  const trimmed = query.trim();

  return (
    <section className="relative overflow-hidden px-5 sm:px-10 pt-12 pb-[92px] min-h-[520px]">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: lightGrid,
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage:
            "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
        }}
      />

      <div className="relative max-w-[900px] mx-auto">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const next = draft.trim();
            router.push(
              next ? `/search?q=${encodeURIComponent(next)}` : "/search",
            );
          }}
          className="flex gap-2.5 flex-wrap sm:flex-nowrap"
        >
          <SearchField
            value={draft}
            onChange={setDraft}
            placeholder="Search agents, models, platforms..."
          />
          <button
            type="submit"
            className="h-11 px-6 rounded-[10px] bg-brand text-white text-[13.5px] font-bold cursor-pointer transition-colors duration-200 hover:bg-brand-strong"
          >
            Search
          </button>
        </form>

        {hits.length > 0 ? (
          <div className="mt-8 flex flex-col gap-3.5">
            {hits.map((hit) => {
              const accent = accents[hit.kindLabel] ?? accents["AI Agent"];
              return (
                <Link
                  key={hit.href}
                  href={hit.href}
                  className="group relative overflow-hidden flex items-start gap-4 px-6 py-5 bg-white border border-[#e8e0d5] rounded-2xl transition-[border-color,box-shadow,transform] duration-300 hover:border-[#d5bf9b] hover:shadow-[0_26px_50px_-30px_rgba(52,33,20,.3)] hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden
                    className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                    style={{ background: accent.color }}
                  />
                  <span
                    className="grid place-items-center shrink-0 w-11 h-11 rounded-xl text-[13px] font-extrabold transition-colors duration-300"
                    style={{ background: accent.tint, color: accent.color }}
                  >
                    {initials(hit.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-[16.5px] font-bold tracking-[-0.02em] text-ink">
                        <Highlight text={hit.name} query={query} />
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-extrabold tracking-[.08em]"
                        style={{ background: accent.tint, color: accent.color }}
                      >
                        {hit.kindLabel.toUpperCase()}
                      </span>
                    </span>
                    <span className="block mt-0.5 text-[12.5px] font-semibold text-[#79654f]">
                      {hit.companyName}
                    </span>
                    <span className="block mt-2 text-sm leading-[1.62] text-ink-muted line-clamp-2">
                      <Highlight text={hit.shortDescription} query={query} />
                    </span>
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={accent.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 p-[42px] border border-dashed border-[#dccfbc] bg-[#fdfbf7] rounded-2xl text-center">
            <h3 className="text-[17px] font-bold tracking-[-0.01em] text-ink">
              {trimmed ? "No results found" : "Start typing to search"}
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
              {trimmed
                ? `Nothing matched “${trimmed}”. Try a broader term, or browse a category below.`
                : "Search the full catalog, or jump straight into a category."}
            </p>
            <div className="mt-5 flex items-center justify-center gap-2 flex-wrap">
              {shortcuts.map((shortcut) => (
                <Link
                  key={shortcut.href}
                  href={shortcut.href}
                  className="px-4 py-2.5 rounded-full bg-white border border-[#e3d9cb] text-[12.5px] font-bold text-ink-soft transition-colors duration-200 hover:border-[#c9ae85]"
                >
                  {shortcut.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
