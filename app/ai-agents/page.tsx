import type { Metadata } from "next";

import { AgentCatalog } from "@/components/catalog/agent-catalog";
import { BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { CatalogHero, HeroStat } from "@/components/catalog/catalog-hero";
import { getAgentCategories, getAgentCounts, listAgents } from "@/lib/data";

export const metadata: Metadata = {
  title: "AI Agents | VIDYA AI BANK",
  description:
    "Autonomous AI agents for enterprise use cases. Browse by category to find vendor solutions tailored to your industry.",
};

const crumbs = [{ label: "AI Agents" }];

export default function AiAgentsPage() {
  const counts = getAgentCounts();

  return (
    <div className="font-display bg-canvas">
      <BreadcrumbJsonLd items={crumbs} />
      <CatalogHero
        title="AI Agents"
        countLabel={`${counts.totalUseCases} use cases`}
        description="Autonomous AI agents for enterprise use cases. Browse by category to find vendor solutions tailored to your industry."
        meta={
          <>
            <HeroStat
              icon={
                <>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                </>
              }
            >
              {counts.totalVendors} vendors
            </HeroStat>
            <HeroStat
              icon={
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              }
            >
              {counts.totalCertified} certified
            </HeroStat>
          </>
        }
      />
      <AgentCatalog agents={listAgents()} categories={getAgentCategories()} />
    </div>
  );
}
