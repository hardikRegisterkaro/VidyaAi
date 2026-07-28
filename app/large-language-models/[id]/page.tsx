import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ModelDetailView } from "@/components/detail/model-detail";
import { getContactConfig, getModel, listModelIds } from "@/lib/data";

// Next.js 16 passes route params as a promise.
type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listModelIds("llm").map((id) => ({ id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const model = getModel("llm", id);
  if (!model) return { title: "Model not found | VIDYA AI BANK" };

  return {
    title: `${model.name} | VIDYA AI BANK`,
    description: model.shortDescription,
  };
}

export default async function LargeLanguageModelPage({ params }: Params) {
  const { id } = await params;
  const model = getModel("llm", id);
  if (!model) notFound();

  return (
    <ModelDetailView
      model={model}
      kind="llm"
      email={getContactConfig().support.email}
    />
  );
}
