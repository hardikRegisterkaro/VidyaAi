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
  FilterSelect,
  ResultCount,
  SearchField,
} from "@/components/catalog/filter-bar";
import { Pagination } from "@/components/catalog/pagination";
import { formatCompact, initials } from "@/lib/utils";
import type { Catalog, LicenseType, ModelSummary } from "@/lib/types";

const PAGE_SIZE = 9;

/** Licence is the primary axis on these pages, so it drives the card accent. */
const licenseColors: Record<LicenseType, { color: string; tint: string }> = {
  "open-source": { color: "#6e7a46", tint: "#eef0e0" },
  proprietary: { color: "#8a5a3c", tint: "#f3e7dc" },
};

const licenseLabel: Record<LicenseType, string> = {
  "open-source": "Open Source",
  proprietary: "Proprietary",
};

const typeOptions = [
  { value: "all", label: "All Types" },
  { value: "text", label: "Text" },
  { value: "voice", label: "Voice" },
  { value: "image", label: "Image" },
  { value: "multimodal", label: "Multimodal" },
];

const certificationOptions = [
  { value: "all", label: "All" },
  { value: "certified", label: "Certified Only" },
  { value: "uncertified", label: "Not Certified" },
];

const sortOptions = [
  { value: "name_asc", label: "Name (A–Z)" },
  { value: "company_desc", label: "Company (Z–A)" },
  { value: "parameters_desc", label: "Parameters ↓" },
];

/** `"1.1T"` → 1.1e12, so parameter counts sort numerically rather than as text. */
function parseParameters(value: string | null): number {
  if (!value) return -1;
  const match = /^([\d.]+)\s*([TBMK]?)/i.exec(value.trim());
  if (!match) return -1;
  const scale: Record<string, number> = {
    T: 1e12,
    B: 1e9,
    M: 1e6,
    K: 1e3,
    "": 1,
  };
  return Number(match[1]) * (scale[match[2].toUpperCase()] ?? 1);
}

export function ModelCatalog({
  catalog,
  segment,
  placeholder,
  noun,
}: {
  catalog: Catalog<ModelSummary>;
  /** Route segment used for detail links, e.g. `large-language-models`. */
  segment: string;
  placeholder: string;
  /** Singular noun used in counts and the empty state. */
  noun: string;
}) {
  const [license, setLicense] = useState<LicenseType | "all">("all");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [certification, setCertification] = useState("all");
  const [sort, setSort] = useState("name_asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = catalog.items.filter((model) => {
      if (license !== "all" && model.licenseType !== license) return false;
      if (type !== "all" && model.type?.toLowerCase() !== type) return false;
      if (certification === "certified" && !model.vidyaAiCertified)
        return false;
      if (certification === "uncertified" && model.vidyaAiCertified) {
        return false;
      }
      if (
        q &&
        !`${model.name} ${model.companyName}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return result.sort((a, b) => {
      switch (sort) {
        case "company_desc":
          return b.companyName.localeCompare(a.companyName);
        case "parameters_desc":
          return parseParameters(b.parameters) - parseParameters(a.parameters);
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [catalog.items, license, query, type, certification, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  /** Any filter change invalidates the current page offset. */
  const reset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  const resetAll = () => {
    setQuery("");
    setType("all");
    setCertification("all");
    setLicense("all");
    setPage(1);
  };

  return (
    <>
      <FilterBar>
        <SearchField
          value={query}
          onChange={reset(setQuery)}
          placeholder={placeholder}
        />

        <div className="flex items-center gap-1.5 flex-wrap">
          <FilterPill
            active={license === "all"}
            onClick={() => reset(setLicense)("all")}
            count={catalog.total}
          >
            All
          </FilterPill>
          <FilterPill
            active={license === "open-source"}
            onClick={() => reset(setLicense)("open-source")}
            count={catalog.licenseCounts.openSource}
          >
            Open Source
          </FilterPill>
          <FilterPill
            active={license === "proprietary"}
            onClick={() => reset(setLicense)("proprietary")}
            count={catalog.licenseCounts.proprietary}
          >
            Proprietary
          </FilterPill>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <FilterSelect
            label="Filter by model type"
            value={type}
            onChange={reset(setType)}
            options={typeOptions}
          />
          <FilterSelect
            label="Filter by certification"
            value={certification}
            onChange={reset(setCertification)}
            options={certificationOptions}
          />
          <FilterSelect
            label="Sort models"
            value={sort}
            onChange={reset(setSort)}
            options={sortOptions}
          />
        </div>

        <ResultCount>
          Showing {filtered.length} {noun}
          {filtered.length === 1 ? "" : "s"}
        </ResultCount>
      </FilterBar>

      <CatalogGrid>
        {visible.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visible.map((model, index) => {
                const { color, tint } = licenseColors[model.licenseType];
                const chips = [
                  model.parameters,
                  // A zero context window means "unknown" and is left off.
                  model.contextWindow
                    ? `${formatCompact(model.contextWindow)} ctx`
                    : null,
                ].filter(Boolean) as string[];

                return (
                  <EntityCard
                    key={model.id}
                    href={`/${segment}/${model.id}`}
                    color={color}
                    tint={tint}
                    rank={String(
                      (currentPage - 1) * PAGE_SIZE + index + 1,
                    ).padStart(2, "0")}
                    label={model.companyName}
                    title={model.name}
                    body={model.shortDescription}
                    chips={chips}
                    tile={
                      <span className="text-base font-extrabold tracking-[-0.02em]">
                        {initials(model.companyName)}
                      </span>
                    }
                    footerLeft={`${licenseLabel[model.licenseType]} · ${model.type}`}
                  />
                );
              })}
            </div>
            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </>
        ) : (
          <EmptyState
            title={`No ${noun}s match`}
            description={`Try a different term, or reset the filters to see all ${catalog.total} ${noun}s.`}
            onReset={resetAll}
          />
        )}
      </CatalogGrid>
    </>
  );
}
