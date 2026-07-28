import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Users } from "lucide-react";

import { Breadcrumb, BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getAgentSolutions, listAgents } from "@/lib/data";
import { initials } from "@/lib/utils";

/** Emoji shown beside a use case; anything unmapped falls back to the robot. */
const categoryEmoji: Record<string, string> = {
  Finance: "💰",
  Legal: "⚖️",
};

function categoryIcon(category: string): string {
  return categoryEmoji[category] ?? "🤖";
}

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listAgents().map((agent) => ({ id: agent.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const data = getAgentSolutions(id);
  if (!data) return { title: "Use case not found | VIDYA AI BANK" };

  return {
    title: `${data.agent.name} | VIDYA AI BANK`,
    description: data.agent.shortDescription,
  };
}

export default async function AgentUseCasePage({ params }: Params) {
  const { id } = await params;
  const data = getAgentSolutions(id);
  if (!data) notFound();

  const { agent, availableSolutions } = data;
  const crumbs = [
    { label: "AI Agents", href: "/ai-agents" },
    { label: agent.name },
  ];

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Link
          href="/ai-agents"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Agents
        </Link>

        <div className="rounded-xl border bg-card p-8 mb-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">{categoryIcon(agent.category)}</span>
            <Badge variant="secondary" className="text-xs font-semibold">
              {agent.category}
            </Badge>
          </div>

          <h1 className="text-3xl font-bold text-foreground mb-3">
            {agent.name}
          </h1>
          <p className="text-base text-muted-foreground font-medium mb-4">
            {agent.shortDescription}
          </p>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-1.5 bg-muted/50 rounded-lg px-3 py-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">
                <strong className="text-foreground">
                  {agent.totalVendorSolutions}
                </strong>{" "}
                <span className="text-muted-foreground">
                  vendor{agent.totalVendorSolutions === 1 ? "" : "s"}
                </span>
              </span>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold text-foreground mb-6">
          Available Solutions
        </h2>

        {availableSolutions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableSolutions.map((solution) => (
              <div
                key={solution.id}
                className="group rounded-xl border bg-card p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0 group-hover:bg-primary/15 transition-colors">
                    {initials(solution.name)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {solution.name}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {solution.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-auto">
                  <Link href={`/ai-agents/${id}/${solution.id}`}>
                    <Button
                      variant="outline"
                      className="w-full group/btn gap-2"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            No vendor solutions are listed for this use case yet.
          </p>
        )}
      </div>
    </div>
  );
}
