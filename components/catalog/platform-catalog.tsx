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
import { initials } from "@/lib/utils";
import type { Catalog, LicenseType, PlatformSummary } from "@/lib/types";

const PAGE_SIZE = 9;

const licenseColors: Record<LicenseType, { color: string; tint: string }> = {
  "open-source": { color: "#6e7a46", tint: "#eef0e0" },
  proprietary: { color: "#b5772b", tint: "#faeedc" },
};

const licenseLabel: Record<LicenseType, string> = {
  "open-source": "Open Source",
  proprietary: "Proprietary",
};

const certificationOptions = [
  { value: "all", label: "All" },
  { value: "certified", label: "Certified Only" },
  { value: "uncertified", label: "Not Certified" },
];

const sortOptions = [
  { value: "name_asc", label: "Name (A–Z)" },
  { value: "name_desc", label: "Name (Z–A)" },
  { value: "company_asc", label: "Company (A–Z)" },
];

export function PlatformCatalog({
  catalog,
}: {
  catalog: Catalog<PlatformSummary>;
}) {
  const [license, setLicense] = useState<LicenseType | "all">("all");
  const [query, setQuery] = useState("");
  const [certification, setCertification] = useState("all");
  const [sort, setSort] = useState("name_asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = catalog.items.filter((platform) => {
      if (license !== "all" && platform.licenseType !== license) return false;
      if (certification === "certified" && !platform.vidyaAiCertified) {
        return false;
      }
      if (certification === "uncertified" && platform.vidyaAiCertified) {
        return false;
      }
      if (
        q &&
        !`${platform.name} ${platform.companyName}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return result.sort((a, b) => {
      switch (sort) {
        case "name_desc":
          return b.name.localeCompare(a.name);
        case "company_asc":
          return a.companyName.localeCompare(b.companyName);
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [catalog.items, license, query, certification, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const reset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  const resetAll = () => {
    setQuery("");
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
          placeholder="Search by platform or company..."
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
            label="Filter by certification"
            value={certification}
            onChange={reset(setCertification)}
            options={certificationOptions}
          />
          <FilterSelect
            label="Sort platforms"
            value={sort}
            onChange={reset(setSort)}
            options={sortOptions}
          />
        </div>

        <ResultCount>
          Showing {filtered.length} platform{filtered.length === 1 ? "" : "s"}
        </ResultCount>
      </FilterBar>

      <CatalogGrid>
        {visible.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visible.map((platform, index) => {
                const { color, tint } = licenseColors[platform.licenseType];

                return (
                  <EntityCard
                    key={platform.id}
                    href={`/ai-platforms/${platform.id}`}
                    color={color}
                    tint={tint}
                    rank={String(
                      (currentPage - 1) * PAGE_SIZE + index + 1,
                    ).padStart(2, "0")}
                    label={platform.companyName}
                    title={platform.name}
                    body={platform.shortDescription}
                    chips={platform.features.slice(0, 3)}
                    tile={
                      <span className="text-base font-extrabold tracking-[-0.02em]">
                        {initials(platform.name)}
                      </span>
                    }
                    footerLeft={
                      platform.targetAudience ??
                      licenseLabel[platform.licenseType]
                    }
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
            title="No platforms match"
            description={`Try a different term, or reset the filters to see all ${catalog.total} platforms.`}
            onReset={resetAll}
          />
        )}
      </CatalogGrid>
    </>
  );
}
