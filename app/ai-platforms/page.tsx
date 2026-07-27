import type { Metadata } from "next";

import {
  Breadcrumb,
  BreadcrumbJsonLd,
} from "@/components/catalog/breadcrumb";
import { PageHero } from "@/components/catalog/page-hero";
import { PlatformCatalog } from "@/components/catalog/platform-catalog";
import { getPlatformCatalog } from "@/lib/data";

export const metadata: Metadata = {
  title: "AI Platforms | VIDYA AI BANK",
  description:
    "End-to-end MLOps platforms for training, fine-tuning, deploying, and monitoring AI at enterprise scale.",
};

const crumbs = [{ label: "AI Platforms" }];

export default function AiPlatformsPage() {
  const catalog = getPlatformCatalog();

  return (
    <div className="min-h-screen bg-background pb-24">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      <PageHero
        title="AI Platforms"
        count={`${catalog.total} platforms`}
        description="End-to-end MLOps platforms for training, fine-tuning, deploying, and monitoring AI at enterprise scale."
      />

      <PlatformCatalog catalog={catalog} />
    </div>
  );
}
