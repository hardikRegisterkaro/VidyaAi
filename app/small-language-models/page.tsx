import type { Metadata } from "next";

import { BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { CatalogHero, HeroStat } from "@/components/catalog/catalog-hero";
import { ModelCatalog } from "@/components/catalog/model-catalog";
import { getModelCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "Small Language Models | VIDYA AI BANK",
  description:
    "Efficient, edge-deployable models for high-volume, low-latency, on-premise AI applications.",
};

const crumbs = [{ label: "Small Language Models" }];

export default function SmallLanguageModelsPage() {
  const catalog = getModelCatalog("slm");

  return (
    <div className="font-display bg-canvas">
      <BreadcrumbJsonLd items={crumbs} />
      <CatalogHero
        title="Small Language Models"
        countLabel={`${catalog.total} models`}
        description="Efficient, edge-deployable models for high-volume, low-latency, on-premise AI applications."
        meta={
          <>
            <HeroStat
              icon={
                <>
                  <path d="m12 2 10 5-10 5L2 7z" />
                  <path d="m2 12 10 5 10-5" />
                  <path d="m2 17 10 5 10-5" />
                </>
              }
            >
              {catalog.licenseCounts.openSource} open source
            </HeroStat>
            <HeroStat
              icon={
                <>
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </>
              }
            >
              {catalog.licenseCounts.proprietary} proprietary
            </HeroStat>
          </>
        }
      />
      <ModelCatalog
        catalog={catalog}
        segment="small-language-models"
        placeholder="Search by model or company..."
        noun="model"
      />
    </div>
  );
}
