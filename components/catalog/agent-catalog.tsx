"use client";

import { Filter, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { AgentCard, categoryFilterEmoji } from "@/components/catalog/cards";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { AgentUseCase } from "@/lib/types";

export function AgentCatalog({
  agents,
  categories,
}: {
  agents: AgentUseCase[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return agents.filter((agent) => {
      if (category !== "All" && agent.category !== category) return false;
      if (
        q &&
        !agent.departmentName.toLowerCase().includes(q) &&
        !agent.shortDescription.toLowerCase().includes(q) &&
        !agent.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [agents, query, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search use cases or vendors…"
            aria-label="Search use cases or vendors"
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <Filter className="w-4 h-4 text-muted-foreground mr-1" />
        {["All", ...categories].map((option) => {
          const active = option === category;
          const emoji = option === "All" ? "" : categoryFilterEmoji(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => setCategory(option)}
              className={cn(
                "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-all",
                active
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
              )}
            >
              {option !== "All" && <span>{emoji}</span>}
              {option}
            </button>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Showing <strong className="text-foreground">{filtered.length}</strong>{" "}
        use case{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search className="w-10 h-10 mx-auto mb-4 text-muted-foreground/50" />
          <p className="font-medium text-foreground">No use cases found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search or category filter.
          </p>
        </div>
      )}
    </div>
  );
}
