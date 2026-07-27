import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { DetailShell } from "@/components/detail/detail-shell";
import { buttonClasses } from "@/components/ui/button";
import { getAgentSolutions, getSolution, listSolutionIds } from "@/lib/data";
import { initials } from "@/lib/utils";

type Params = { params: Promise<{ id: string; solutionId: string }> };

export function generateStaticParams() {
  return listSolutionIds().flatMap((solutionId) => {
    const detail = getSolution(solutionId);
    return detail ? [{ id: detail.parent.agentId, solutionId }] : [];
  });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { solutionId } = await params;
  const detail = getSolution(solutionId);
  if (!detail) return { title: "Solution not found | VIDYA AI BANK" };

  return {
    title: `${detail.solution.name} | VIDYA AI BANK`,
    description: detail.solution.shortDescription,
  };
}

export default async function VendorSolutionPage({ params }: Params) {
  const { id, solutionId } = await params;
  const detail = getSolution(solutionId);
  // Guard against a solution id that belongs to a different use case.
  if (!detail || detail.parent.agentId !== id) notFound();

  const { parent, solution } = detail;
  const agent = getAgentSolutions(id);

  return (
    <DetailShell
      crumbs={[
        { label: "AI Agents", href: "/ai-agents" },
        { label: parent.agentName, href: `/ai-agents/${id}` },
        { label: solution.name },
      ]}
      backHref={`/ai-agents/${id}`}
      backLabel={`Back to ${parent.agentName}`}
      shareTitle={`${solution.name} — ${parent.agentName}`}
      sharePath={`/ai-agents/${id}/${solutionId}`}
      context={solution.name}
    >
      <div className="flex items-start gap-4 mb-3">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0 border border-primary/10">
          {initials(agent?.agent.name ?? solution.name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-foreground">
              {solution.name}
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            {parent.useCaseName} · {parent.categoryName}
          </p>
        </div>
      </div>

      {(solution.longDescription || solution.shortDescription) && (
        <div
          className="text-sm text-muted-foreground leading-relaxed mb-4 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-foreground [&_em]:italic"
          dangerouslySetInnerHTML={{
            __html:
              solution.longDescription ?? `<p>${solution.shortDescription}</p>`,
          }}
        />
      )}

      {solution.website && (
        <a
          href={solution.website}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses({
            variant: "outline",
            size: "sm",
            className: "gap-2",
          })}
        >
          <ExternalLink className="w-3.5 h-3.5" />
          Visit Website
        </a>
      )}
    </DetailShell>
  );
}
