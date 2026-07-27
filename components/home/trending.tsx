import Link from "next/link";
import { ArrowRight, Flame, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { getTrending } from "@/lib/data";
import type { TrendingItem } from "@/lib/types";

/** Human label and destination for each trending category. */
const kinds: Record<
  TrendingItem["category"],
  { label: string; segment: string }
> = {
  llm: { label: "LLM", segment: "large-language-models" },
  slm: { label: "SLM", segment: "small-language-models" },
  platform: { label: "Platform", segment: "ai-platforms" },
  agent: { label: "Agent", segment: "ai-agents" },
};

export function Trending() {
  const items = getTrending();
  if (items.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
      <div className="flex items-center gap-3 mb-10">
        <div className="flex items-center gap-2">
          <Flame className="w-6 h-6 text-orange-500" />
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Trending Now
          </h2>
        </div>
        <TrendingUp className="w-5 h-5 text-muted-foreground" />
        <p className="text-muted-foreground text-sm hidden sm:block">
          Top-rated picks across all categories
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const kind = kinds[item.category];
          return (
            <Link
              key={`${item.category}-${item.id}`}
              href={`/${kind.segment}/${item.id}`}
              className="group text-left w-full"
            >
              <div className="rounded-xl border bg-card p-5 hover:shadow-md hover:border-primary/30 transition-all duration-200 flex flex-col gap-3 h-full">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    Trending {kind.label}
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    Trending
                  </Badge>
                </div>
                <div>
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors text-lg leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {item.companyName} · {item.shortDescription}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2 border-t">
                  <span className="text-xs bg-muted px-2.5 py-1 rounded-full font-medium text-muted-foreground">
                    {kind.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
