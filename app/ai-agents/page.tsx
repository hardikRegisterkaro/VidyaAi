import type { Metadata } from "next";
import { ShieldCheck, Users } from "lucide-react";

import { AgentCatalog } from "@/components/catalog/agent-catalog";
import {
  Breadcrumb,
  BreadcrumbJsonLd,
} from "@/components/catalog/breadcrumb";
import { PageHero } from "@/components/catalog/page-hero";
import { getAgentCategories, getAgentCounts, listAgents } from "@/lib/data";

export const metadata: Metadata = {
  title: "AI Agents | VIDYA AI BANK",
  description:
    "Autonomous AI agents for enterprise use cases. Browse by category to find vendor solutions tailored to your industry.",
};

const crumbs = [{ label: "AI Agents" }];

export default function AiAgentsPage() {
  const agents = listAgents();
  const counts = getAgentCounts();
  const categories = getAgentCategories();

  return (
    <div className="min-h-screen bg-background pb-24">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      <PageHero
        title="AI Agents"
        count={`${counts.totalUseCases} use cases`}
        description="Autonomous AI agents for enterprise use cases. Browse by category to find vendor solutions tailored to your industry."
        meta={
          <>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>
                <strong className="text-foreground">
                  {counts.totalVendors}
                </strong>{" "}
                vendors
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <ShieldCheck className="w-4 h-4" />
              <span>
                <strong className="text-foreground">
                  {counts.totalCertified}
                </strong>{" "}
                certified
              </span>
            </div>
          </>
        }
      />

      <AgentCatalog agents={agents} categories={categories} />
    </div>
  );
}
