import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ModelDetailView } from "@/components/detail/model-detail";
import { getContactConfig, getModel, listModelIds } from "@/lib/data";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listModelIds("slm").map((id) => ({ id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const model = getModel("slm", id);
  if (!model) return { title: "Model not found | VIDYA AI BANK" };

  return {
    title: `${model.name} | VIDYA AI BANK`,
    description: model.shortDescription,
  };
}

export default async function SmallLanguageModelPage({ params }: Params) {
  const { id } = await params;
  const model = getModel("slm", id);
  if (!model) notFound();

  return (
    <ModelDetailView
      model={model}
      kind="slm"
      email={getContactConfig().support.email}
    />
  );
}
