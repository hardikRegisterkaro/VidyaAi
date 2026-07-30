"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { FilterSelect, SearchField } from "@/components/catalog/filter-bar";
import { initials } from "@/lib/utils";
import type { VendorSolutionSummary } from "@/lib/types";

const sortOptions = [
  { value: "featured", label: "Sort by: Featured" },
  { value: "name", label: "Sort by: Name" },
];

export function SolutionList({
  agentId,
  solutions,
}: {
  agentId: string;
  solutions: VendorSolutionSummary[];
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = solutions.filter(
      (s) => !q || `${s.name} ${s.shortDescription}`.toLowerCase().includes(q),
    );
    // "Featured" keeps the order the API returned; certified float to the top.
    return sort === "name"
      ? [...list].sort((a, b) => a.name.localeCompare(b.name))
      : [...list].sort((a, b) => Number(b.certified) - Number(a.certified));
  }, [solutions, query, sort]);

  const trimmed = query.trim();
  const resultLabel = trimmed
    ? `${visible.length} solution${visible.length === 1 ? "" : "s"} match “${trimmed}”`
    : "Vetted vendors offering this use case";

  return (
    <section
      id="solutions"
      className="bg-white px-5 sm:px-10 pt-14 pb-[76px] border-b border-[#ede6db] scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <div className="text-[11px] font-extrabold tracking-[.16em] text-brand">
              MARKETPLACE
            </div>
            <h2 className="mt-3 text-[26px] sm:text-[34px] leading-[1.1] tracking-[-0.03em] font-extrabold text-ink">
              Available Solutions
            </h2>
            <p className="mt-2 text-sm font-medium text-ink-muted">
              {resultLabel}
            </p>
          </div>

          {solutions.length > 1 && (
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="w-[288px] max-w-full">
                <SearchField
                  value={query}
                  onChange={setQuery}
                  placeholder="Search solutions..."
                />
              </div>
              <FilterSelect
                label="Sort solutions"
                value={sort}
                onChange={setSort}
                options={sortOptions}
              />
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col gap-[18px]">
          {visible.map((solution) => (
            <div
              key={solution.id}
              className="group relative overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_268px] bg-white border border-[#e8e0d5] transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(.16,1,.3,1)] hover:border-[#d5bf9b] hover:shadow-[0_26px_50px_-26px_rgba(52,33,20,.3)] hover:-translate-y-[3px]"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 right-0 h-[3px] bg-brand origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
              />

              <div className="px-[30px] py-7">
                <div className="flex items-start gap-[18px]">
                  <span className="grid place-items-center shrink-0 w-14 h-14 bg-[#f7f2ea] border border-[#ebe3d8] text-[18px] font-extrabold tracking-[-0.02em] text-ink-soft transition-[background,color,border-color] duration-300 group-hover:bg-[#3f2917] group-hover:border-[#3f2917] group-hover:text-white">
                    {initials(solution.name)}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl font-bold tracking-[-0.022em] text-ink">
                        {solution.name}
                      </h3>
                      {solution.certified && (
                        <span className="px-2.5 py-1 rounded-full bg-[#f6eddd] text-[10px] font-extrabold tracking-[.08em] text-brand">
                          VIDYA AI CERTIFIED
                        </span>
                      )}
                    </div>
                    <p className="mt-3 max-w-[620px] text-sm leading-[1.62] text-ink-muted">
                      {solution.shortDescription}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-[18px] p-7 border-t lg:border-t-0 lg:border-l border-hairline-soft bg-[#fdfbf7]">
                <Link
                  href={`/ai-agents/${agentId}/${solution.id}`}
                  className="inline-flex items-center justify-between gap-3 px-[18px] py-3.5 border border-brand bg-white text-[13.5px] font-bold text-brand transition-[background,color] duration-[250ms] hover:bg-brand hover:text-white"
                >
                  View Details
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}

          {visible.length === 0 && (
            <div className="p-[42px] border border-dashed border-[#dccfbc] bg-[#fdfbf7] text-center">
              <h3 className="text-[17px] font-bold tracking-[-0.01em] text-ink">
                No solutions match
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-ink-muted">
                Try a different term, or clear the search to see every vendor
                listed under this use case.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-[18px] px-5 py-[11px] bg-brand text-white text-[13px] font-bold cursor-pointer transition-colors duration-200 hover:bg-brand-strong"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
