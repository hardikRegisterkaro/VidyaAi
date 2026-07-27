import type { Metadata } from "next";

import {
  Breadcrumb,
  BreadcrumbJsonLd,
} from "@/components/catalog/breadcrumb";
import { ModelCatalog } from "@/components/catalog/model-catalog";
import { PageHero } from "@/components/catalog/page-hero";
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
    <div className="min-h-screen bg-background pb-24">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      <PageHero
        title="Small Language Models"
        count={`${catalog.total} models`}
        description="Efficient, edge-deployable models for high-volume, low-latency, on-premise AI applications."
      />

      <ModelCatalog
        catalog={catalog}
        segment="small-language-models"
        placeholder="Search by model or company…"
      />
    </div>
  );
}
