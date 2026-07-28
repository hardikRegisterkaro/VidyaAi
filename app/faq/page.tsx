import type { Metadata } from "next";

import { BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { CatalogHero } from "@/components/catalog/catalog-hero";
import { FaqAccordion } from "@/components/faq-accordion";
import { getFaqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ | VIDYA AI BANK",
  description: "Everything you need to know about VIDYA AI BANK.",
};

const crumbs = [{ label: "FAQ" }];

export default function FaqPage() {
  const faqs = getFaqs();

  return (
    <div className="font-display bg-canvas">
      <BreadcrumbJsonLd items={crumbs} />
      <CatalogHero
        title="FAQ"
        countLabel={`${faqs.length} questions`}
        description="Everything you need to know about VIDYA AI BANK — what we list, how we vet it, and how to get help."
      />
      <FaqAccordion faqs={faqs} />
    </div>
  );
}
