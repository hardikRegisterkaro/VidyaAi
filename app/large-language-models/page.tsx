import type { Metadata } from "next";

import {
  Breadcrumb,
  BreadcrumbJsonLd,
} from "@/components/catalog/breadcrumb";
import { ModelCatalog } from "@/components/catalog/model-catalog";
import { PageHero } from "@/components/catalog/page-hero";
import { getModelCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "Large Language Models | VIDYA AI BANK",
  description:
    "Frontier foundation models for complex reasoning, code generation, and multimodal tasks.",
};

const crumbs = [{ label: "Large Language Models" }];

export default function LargeLanguageModelsPage() {
  const catalog = getModelCatalog("llm");

  return (
    <div className="min-h-screen bg-background pb-24">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      <PageHero
        title="Large Language Models"
        count={`${catalog.total} models`}
        description="Frontier foundation models for complex reasoning, code generation, and multimodal tasks."
      />

      <ModelCatalog
        catalog={catalog}
        segment="large-language-models"
        placeholder="Search by model or company…"
      />
    </div>
  );
}
