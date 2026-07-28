"use client";

import { useMemo, useState } from "react";

import {
  CatalogGrid,
  EmptyState,
  EntityCard,
} from "@/components/catalog/entity-card";
import {
  FilterBar,
  FilterPill,
  ResultCount,
  SearchField,
} from "@/components/catalog/filter-bar";
import type { AgentUseCase } from "@/lib/types";

/** Accent + tint per use-case category, straight from the design file. */
const categoryColors: Record<string, { color: string; tint: string }> = {
  General: { color: "#2f6bf6", tint: "#eaf1ff" },
  "Customer Support": { color: "#7c5cf0", tint: "#f0ecfd" },
  Legal: { color: "#189a5b", tint: "#e7f6ee" },
  Finance: { color: "#e3760f", tint: "#fdefe3" },
};

const fallbackColor = { color: "#2f6bf6", tint: "#eaf1ff" };

const agentIcon = (
  <svg
    width="23"
    height="23"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v4" />
    <path d="M8 16h.01" />
    <path d="M16 16h.01" />
  </svg>
);

export function AgentCatalog({
  agents,
  categories,
}: {
  agents: AgentUseCase[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((agent) => {
      if (category !== "All" && agent.category !== category) return false;
      if (
        q &&
        !`${agent.departmentName} ${agent.shortDescription} ${agent.category}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [agents, query, category]);

  const resetAll = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <>
      <FilterBar>
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Search use cases or vendors..."
        />

        <div className="flex items-center gap-1.5 flex-wrap">
          {["All", ...categories].map((option) => (
            <FilterPill
              key={option}
              active={option === category}
              onClick={() => setCategory(option)}
            >
              {option}
            </FilterPill>
          ))}
        </div>

        <ResultCount>
          Showing {filtered.length} use case{filtered.length === 1 ? "" : "s"}
        </ResultCount>
      </FilterBar>

      <CatalogGrid>
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((agent, index) => {
              const { color, tint } =
                categoryColors[agent.category] ?? fallbackColor;

              return (
                <EntityCard
                  key={agent.id}
                  href={`/ai-agents/${agent.id}`}
                  color={color}
                  tint={tint}
                  rank={String(index + 1).padStart(2, "0")}
                  label={agent.category}
                  title={agent.departmentName}
                  body={agent.shortDescription}
                  tile={agentIcon}
                  footerLeft={`${agent.totalVendors} ${
                    agent.totalVendors === 1 ? "Vendor" : "Vendors"
                  }`}
                />
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No use cases match"
            description={`Try a different term, or reset the filters to see all ${agents.length} use cases.`}
            onReset={resetAll}
          />
        )}
      </CatalogGrid>
    </>
  );
}
