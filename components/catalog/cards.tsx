import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { initials } from "@/lib/utils";
import type {
  AgentUseCase,
  ModelSummary,
  PlatformSummary,
} from "@/lib/types";

const cardShell =
  "group rounded-xl border bg-card shadow-xs hover:shadow-lg transition-all duration-300 hover:border-primary/30 flex flex-col";

/** Emoji shown beside a use case; anything unmapped falls back to the robot. */
const categoryEmoji: Record<string, string> = {
  Finance: "💰",
  Legal: "⚖️",
};

export function categoryIcon(category: string): string {
  return categoryEmoji[category] ?? "🤖";
}

export function categoryFilterEmoji(category: string): string {
  return categoryEmoji[category] ?? "";
}

function CardAction({ href, label }: { href: string; label: string }) {
  return (
    <div className="px-6 pb-6">
      <Link href={href}>
        <Button className="w-full group/btn">
          {label}
          <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-0.5 transition-transform" />
        </Button>
      </Link>
    </div>
  );
}

export function ModelCard({
  model,
  segment,
}: {
  model: ModelSummary;
  segment: string;
}) {
  return (
    <div className={cardShell}>
      <div className="p-6 flex-1">
        <div className="flex items-start gap-4 mb-4">
          {/* Model avatars key off the vendor, e.g. ZhipuAI → "ZH". */}
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-sm shrink-0">
            {initials(model.companyName)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground truncate">
                {model.name}
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">{model.companyName}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {model.parameters && (
            <Badge variant="outline" className="text-xs font-normal">
              {model.parameters}
            </Badge>
          )}
          {/* A zero context window means "unknown" and is left off the card. */}
          {!!model.contextWindow && (
            <Badge variant="outline" className="text-xs font-normal">
              {model.contextWindow}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs font-normal capitalize">
            {model.type}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
          {model.shortDescription}
        </p>
      </div>
      <CardAction href={`/${segment}/${model.id}`} label="View Details" />
    </div>
  );
}

export function AgentCard({ agent }: { agent: AgentUseCase }) {
  return (
    <div className={cardShell}>
      <div className="p-6 flex-1">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-lg">{categoryIcon(agent.category)}</span>
            <Badge variant="secondary" className="text-xs">
              {agent.category}
            </Badge>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {agent.departmentName}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
          {agent.shortDescription}
        </p>

        <div className="flex items-center gap-3 bg-muted/50 rounded-lg px-3 py-2">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {agent.totalVendors} vendor{agent.totalVendors === 1 ? "" : "s"}
            </span>
          </div>
        </div>
      </div>
      <CardAction href={`/ai-agents/${agent.id}`} label="View Solutions" />
    </div>
  );
}

export function PlatformCard({ platform }: { platform: PlatformSummary }) {
  return (
    <div className={cardShell}>
      <div className="p-6 flex-1">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0 group-hover:bg-primary/15 transition-colors uppercase">
            {platform.name.slice(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                {platform.name}
              </h3>
            </div>
            <p className="text-xs text-muted-foreground">
              {platform.companyName}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
          {platform.shortDescription}
        </p>

        {platform.features.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {platform.features.map((feature) => (
              <span
                key={feature}
                className="text-[11px] px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border"
              >
                {feature.length > 28 ? `${feature.slice(0, 28)}…` : feature}
              </span>
            ))}
          </div>
        )}

        {platform.targetAudience && (
          <p className="text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
            <span className="font-medium text-foreground">Target:</span>{" "}
            {platform.targetAudience}
          </p>
        )}
      </div>
      <CardAction href={`/ai-platforms/${platform.id}`} label="View Details" />
    </div>
  );
}
