import type { Metadata } from "next";

import { Breadcrumb } from "@/components/catalog/breadcrumb";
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

  return (
    <div className="min-h-screen bg-background">
      <Breadcrumb items={[{ label: `Search: "${q}"` }]} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchResults query={q} hits={hits} />
      </div>
    </div>
  );
}
