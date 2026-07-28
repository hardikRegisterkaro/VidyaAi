import type { Metadata } from "next";

import { BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { CatalogHero, HeroStat } from "@/components/catalog/catalog-hero";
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
    <div className="font-display bg-canvas">
      <BreadcrumbJsonLd items={crumbs} />
      <CatalogHero
        title="AI Platforms"
        countLabel={`${catalog.total} platforms`}
        description="End-to-end MLOps platforms for training, fine-tuning, deploying, and monitoring AI at enterprise scale."
        meta={
          <>
            <HeroStat
              icon={
                <>
                  <rect x="2" y="3" width="20" height="8" rx="2" />
                  <rect x="2" y="13" width="20" height="8" rx="2" />
                  <path d="M6 7h.01" />
                  <path d="M6 17h.01" />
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
      <PlatformCatalog catalog={catalog} />
    </div>
  );
}
