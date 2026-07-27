"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { PlatformCard } from "@/components/catalog/cards";
import { LicenseTabs } from "@/components/catalog/license-tabs";
import { Pagination } from "@/components/catalog/pagination";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Catalog, LicenseType, PlatformSummary } from "@/lib/types";

const PAGE_SIZE = 10;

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
  const [license, setLicense] = useState<LicenseType>("open-source");
  const [query, setQuery] = useState("");
  const [certification, setCertification] = useState("all");
  const [sort, setSort] = useState("name_asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = catalog.items.filter((platform) => {
      if (platform.licenseType !== license) return false;
      if (certification === "certified" && !platform.vidyaAiCertified) {
        return false;
      }
      if (certification === "uncertified" && platform.vidyaAiCertified) {
        return false;
      }
      if (
        q &&
        !platform.name.toLowerCase().includes(q) &&
        !platform.companyName.toLowerCase().includes(q)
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

  const reset = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => reset(setQuery)(event.target.value)}
            placeholder="Search by platform or company…"
            aria-label="Search by platform or company"
            className="pl-9"
          />
        </div>
        <Select
          aria-label="Filter by certification"
          value={certification}
          onValueChange={reset(setCertification)}
          options={certificationOptions}
          className="w-full sm:w-[170px]"
        />
        <Select
          aria-label="Sort platforms"
          value={sort}
          onValueChange={reset(setSort)}
          options={sortOptions}
          className="w-full sm:w-[170px]"
        />
      </div>

      <LicenseTabs
        value={license}
        counts={catalog.licenseCounts}
        onChange={reset(setLicense)}
      />

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((platform) => (
            <PlatformCard key={platform.id} platform={platform} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search className="w-10 h-10 mx-auto mb-4 text-muted-foreground/50" />
          <p className="font-medium text-foreground">No platforms found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or filters.
          </p>
        </div>
      )}

      <Pagination
        page={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
}
