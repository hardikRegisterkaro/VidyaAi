"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { ModelCard } from "@/components/catalog/cards";
import { LicenseTabs } from "@/components/catalog/license-tabs";
import { Pagination } from "@/components/catalog/pagination";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { Catalog, LicenseType, ModelSummary } from "@/lib/types";

const PAGE_SIZE = 10;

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

/** Labels reproduce production verbatim, punctuation quirks included. */
const sortOptions = [
  { value: "name_asc", label: "Name (A–Z)" },
  { value: "company_desc", label: "Company (Z-A)" },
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
}: {
  catalog: Catalog<ModelSummary>;
  /** Route segment used for detail links, e.g. `large-language-models`. */
  segment: string;
  placeholder: string;
}) {
  const [license, setLicense] = useState<LicenseType>("open-source");
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [certification, setCertification] = useState("all");
  const [sort, setSort] = useState("name_asc");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const result = catalog.items.filter((model) => {
      if (model.licenseType !== license) return false;
      if (type !== "all" && model.type?.toLowerCase() !== type) return false;
      if (certification === "certified" && !model.vidyaAiCertified) return false;
      if (certification === "uncertified" && model.vidyaAiCertified) return false;
      if (
        q &&
        !model.name.toLowerCase().includes(q) &&
        !model.companyName.toLowerCase().includes(q)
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
            placeholder={placeholder}
            aria-label={placeholder}
            className="pl-9"
          />
        </div>
        <Select
          aria-label="Filter by model type"
          value={type}
          onValueChange={reset(setType)}
          options={typeOptions}
          className="w-full sm:w-[150px]"
        />
        <Select
          aria-label="Filter by certification"
          value={certification}
          onValueChange={reset(setCertification)}
          options={certificationOptions}
          className="w-full sm:w-[170px]"
        />
        <Select
          aria-label="Sort models"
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((model) => (
            <ModelCard key={model.id} model={model} segment={segment} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search className="w-10 h-10 mx-auto mb-4 text-muted-foreground/50" />
          <p className="font-medium text-foreground">No models found</p>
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
