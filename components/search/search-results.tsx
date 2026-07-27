"use client";

import Link from "next/link";
import { ArrowRight, Bot, Brain, Building2, Cpu, Search } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SearchHit, SearchKind } from "@/lib/data";

/** Display order and presentation for each result group. */
const groups: {
  kind: SearchKind;
  label: string;
  Icon: typeof Bot;
}[] = [
  { kind: "agent", label: "AI Agents", Icon: Bot },
  { kind: "llm", label: "Large Language Models", Icon: Brain },
  { kind: "slm", label: "Small Language Models", Icon: Cpu },
  { kind: "platform", label: "AI Platforms", Icon: Building2 },
];

/** Wraps every case-insensitive occurrence of `query` in a <mark>. */
function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;

  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "ig"));
  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={index}
            className="bg-primary/20 text-primary font-semibold rounded-xs px-0.5"
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function SearchResults({
  query,
  hits,
}: {
  query: string;
  hits: SearchHit[];
}) {
  const [activeKind, setActiveKind] = useState<SearchKind | "all">("all");

  const present = groups.filter((group) =>
    hits.some((hit) => hit.kind === group.kind),
  );
  const visible =
    activeKind === "all" ? hits : hits.filter((h) => h.kind === activeKind);

  if (!query) {
    return (
      <div className="text-center py-20">
        <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
        <p className="font-semibold text-foreground">Start searching</p>
        <p className="text-sm text-muted-foreground mt-1">
          Enter a search term in the navigation bar to find AI agents, models,
          and platforms.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-1">
          <div className="p-2 rounded-lg bg-primary/10">
            <Search className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            Results for &quot;<span className="text-primary">{query}</span>&quot;
          </h1>
        </div>
        <p className="text-muted-foreground text-sm ml-12">
          Found {hits.length} result{hits.length === 1 ? "" : "s"} across{" "}
          {present.length} categor{present.length === 1 ? "y" : "ies"}
        </p>
      </div>

      {/* Category chips only earn their space once results span more than one. */}
      {present.length > 1 && (
        <div className="flex items-center gap-2 flex-wrap mb-8">
          {[{ kind: "all" as const, label: "All" }, ...present].map((chip) => (
            <button
              key={chip.kind}
              type="button"
              onClick={() => setActiveKind(chip.kind)}
              className={cn(
                "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-all",
                activeKind === chip.kind
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>
      )}

      {hits.length === 0 ? (
        <div className="text-center py-20">
          <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
          <p className="font-semibold text-foreground">No results found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try a different term, or browse the catalog by category.
          </p>
        </div>
      ) : (
        groups.map((group) => {
          const groupHits = visible.filter((hit) => hit.kind === group.kind);
          if (groupHits.length === 0) return null;

          return (
            <div key={group.kind} className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-primary/10 text-primary">
                  <group.Icon className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-bold text-foreground">
                  {group.label}
                </h2>
                <Badge variant="secondary" className="text-xs font-normal">
                  {groupHits.length}
                </Badge>
              </div>

              <div className="grid gap-3">
                {groupHits.map((hit) => (
                  <Link key={hit.href} href={hit.href} className="block group">
                    <div className="rounded-xl border bg-card p-5 flex items-start justify-between gap-4 hover:shadow-md hover:border-primary/30 transition-all">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <p className="text-xs text-muted-foreground">
                            {hit.kindLabel}
                          </p>
                        </div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          <Highlight text={hit.name} query={query} />
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {hit.companyName}
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 group-hover:text-primary transition-all shrink-0 mt-3" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })
      )}
    </>
  );
}
