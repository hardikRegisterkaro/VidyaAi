import type { Metadata } from "next";

import { CatalogHero } from "@/components/catalog/catalog-hero";
import { SearchResults } from "@/components/search/search-results";
import { search } from "@/lib/data";

export const metadata: Metadata = {
  title: "Search | VIDYA AI BANK",
  description: "Search AI agents, models, and platforms on VIDYA AI BANK.",
};

// Next.js 16 passes search params as a promise.
type Props = {
  searchParams: Promise<{ q?: string }>;
};

export default async function SearchPage({ searchParams }: Props) {
  const { q = "" } = await searchParams;
  const hits = search(q);
  const trimmed = q.trim();

  return (
    <div className="font-display bg-canvas">
      <CatalogHero
        title="Search"
        countLabel={
          trimmed
            ? `${hits.length} result${hits.length === 1 ? "" : "s"}`
            : "Catalog-wide"
        }
        description={
          trimmed
            ? `Matches for “${trimmed}” across agents, language models, and platforms.`
            : "Search across AI Agents, Large and Small Language Models, and AI Platforms."
        }
      />
      <SearchResults query={q} hits={hits} />
    </div>
  );
}
