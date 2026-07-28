import dataset from "@/data/dataset.json";

import type {
  AboutConfig,
  AgentCounts,
  AgentSolutions,
  AgentUseCase,
  Catalog,
  ContactConfig,
  FaqItem,
  ModelDetail,
  ModelKind,
  ModelSummary,
  PlatformDetail,
  PlatformSummary,
  SolutionDetail,
  Stats,
  TrendingItem,
} from "./types";

/**
 * Content layer.
 *
 * `data/dataset.json` is a snapshot of the production catalog, pulled from the
 * public `vidyaaibank.com/api/v1/website/*` endpoints. Keeping it local makes
 * builds deterministic and lets the UI run without the backend. Every read goes
 * through this module, so pointing the site at the live API later means
 * swapping these function bodies for `fetch` calls — nothing else changes.
 */
const db = dataset as unknown as {
  stats: Stats;
  trending: { items: TrendingItem[] };
  agentCategories: { items: string[] };
  contact: ContactConfig;
  agents: { counts: AgentCounts; total: number; items: AgentUseCase[] };
  agentSolutions: Record<string, AgentSolutions>;
  solutionDetail: Record<string, SolutionDetail>;
  llms: Catalog<ModelSummary>;
  llmsDetail: Record<string, ModelDetail>;
  slms: Catalog<ModelSummary>;
  slmsDetail: Record<string, ModelDetail>;
  platforms: Catalog<PlatformSummary>;
  platformsDetail: Record<string, PlatformDetail>;
  about: AboutConfig;
  faqs: { items: FaqItem[] };
};

export function getStats(): Stats {
  return db.stats;
}

export function getTrending(): TrendingItem[] {
  return db.trending.items;
}

/* ---------------------------------------------------------------- agents */

export function getAgentCategories(): string[] {
  return db.agentCategories.items;
}

export function getAgentCounts(): AgentCounts {
  return db.agents.counts;
}

export function listAgents(): AgentUseCase[] {
  return db.agents.items;
}

export function getAgentSolutions(id: string): AgentSolutions | null {
  return db.agentSolutions[id] ?? null;
}

export function getSolution(id: string): SolutionDetail | null {
  return db.solutionDetail[id] ?? null;
}

export function listSolutionIds(): string[] {
  return Object.keys(db.solutionDetail);
}

/* ---------------------------------------------------------------- models */

/** Catalogs are keyed by the same plural slugs the API uses. */
const modelCatalog: Record<ModelKind, Catalog<ModelSummary>> = {
  llm: db.llms,
  slm: db.slms,
};

const modelDetails: Record<ModelKind, Record<string, ModelDetail>> = {
  llm: db.llmsDetail,
  slm: db.slmsDetail,
};

export function getModelCatalog(kind: ModelKind): Catalog<ModelSummary> {
  return modelCatalog[kind];
}

export function getModel(kind: ModelKind, id: string): ModelDetail | null {
  return modelDetails[kind][id] ?? null;
}

export function listModelIds(kind: ModelKind): string[] {
  return Object.keys(modelDetails[kind]);
}

/* ------------------------------------------------------------- platforms */

export function getPlatformCatalog(): Catalog<PlatformSummary> {
  return db.platforms;
}

export function getPlatform(id: string): PlatformDetail | null {
  return db.platformsDetail[id] ?? null;
}

export function listPlatformIds(): string[] {
  return Object.keys(db.platformsDetail);
}

/* --------------------------------------------------------------- contact */

export function getContactConfig(): ContactConfig {
  return db.contact;
}

/* ------------------------------------------------------------ about, faq */

export function getAbout(): AboutConfig {
  return db.about;
}

export function getFaqs(): FaqItem[] {
  return [...db.faqs.items].sort((a, b) => a.displayOrder - b.displayOrder);
}

/* ---------------------------------------------------------------- search */

/** Compact row for the hero's type-ahead; small enough to ship to the client. */
export interface QuickSuggestion {
  label: string;
  /** Uppercase category tag shown on the right of the row. */
  meta: string;
  href: string;
}

/** Every catalog entry, flattened for client-side type-ahead in the hero. */
export function getQuickSuggestions(): QuickSuggestion[] {
  return [
    ...db.agents.items.map((a) => ({
      label: a.departmentName,
      meta: "AGENTS",
      href: `/ai-agents/${a.id}`,
    })),
    ...db.llms.items.map((m) => ({
      label: m.name,
      meta: "LLMS",
      href: `/large-language-models/${m.id}`,
    })),
    ...db.slms.items.map((m) => ({
      label: m.name,
      meta: "SLMS",
      href: `/small-language-models/${m.id}`,
    })),
    ...db.platforms.items.map((p) => ({
      label: p.name,
      meta: "PLATFORMS",
      href: `/ai-platforms/${p.id}`,
    })),
  ];
}

export type SearchKind = "agent" | "llm" | "slm" | "platform";

export interface SearchHit {
  id: string;
  name: string;
  companyName: string;
  shortDescription: string;
  /** Full route the hit links to, e.g. `/large-language-models/23`. */
  href: string;
  kind: SearchKind;
  kindLabel: string;
}

/** Mirrors the site-wide search, matching name/company/description. */
export function search(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const matches = (...fields: (string | null | undefined)[]) =>
    fields.some((f) => f?.toLowerCase().includes(q));

  const hits: SearchHit[] = [];

  const collect = (
    items: { id: string; name: string; company: string; description: string }[],
    kind: SearchKind,
    kindLabel: string,
    segment: string,
  ) => {
    for (const item of items) {
      if (!matches(item.name, item.company, item.description)) continue;
      hits.push({
        id: item.id,
        name: item.name,
        companyName: item.company,
        shortDescription: item.description,
        href: `/${segment}/${item.id}`,
        kind,
        kindLabel,
      });
    }
  };

  const asModel = (m: ModelSummary) => ({
    id: m.id,
    name: m.name,
    company: m.companyName,
    description: m.shortDescription,
  });

  collect(db.llms.items.map(asModel), "llm", "LLM", "large-language-models");
  collect(db.slms.items.map(asModel), "slm", "SLM", "small-language-models");
  collect(
    db.platforms.items.map((p) => ({
      id: p.id,
      name: p.name,
      company: p.companyName,
      description: p.shortDescription,
    })),
    "platform",
    "Platform",
    "ai-platforms",
  );
  collect(
    db.agents.items.map((a) => ({
      id: a.id,
      name: a.departmentName,
      // Use cases have no vendor, so the category stands in for the company.
      company: a.category,
      description: a.shortDescription,
    })),
    "agent",
    "AI Agent",
    "ai-agents",
  );

  return hits;
}
