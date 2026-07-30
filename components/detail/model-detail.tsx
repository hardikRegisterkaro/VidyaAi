import type { ReactNode } from "react";

import { DetailHero, HeroPill } from "@/components/detail/detail-hero";
import {
  DetailSection,
  ProseCards,
  SectionEyebrow,
  ServiceCards,
  SpecGrid,
  toParagraphs,
} from "@/components/detail/detail-sections";
import { Reveal } from "@/components/reveal";
import { formatNumber, initials } from "@/lib/utils";
import type { ModelDetail, ModelKind } from "@/lib/types";

const kinds: Record<ModelKind, { segment: string; label: string }> = {
  llm: { segment: "large-language-models", label: "Large Language Models" },
  slm: { segment: "small-language-models", label: "Small Language Models" },
};

const licenseLabel: Record<string, string> = {
  "open-source": "Open Source",
  proprietary: "Proprietary",
};

export function ModelDetailView({
  model,
  kind,
  email,
}: {
  model: ModelDetail;
  kind: ModelKind;
  email: string;
}) {
  const { segment, label } = kinds[kind];
  const paragraphs = toParagraphs(model.longDescription);

  // Only specs the record actually carries; a zero context window means unknown.
  const specs = (
    [
      model.parameters
        ? { label: "PARAMETERS", value: model.parameters }
        : null,
      model.contextWindow
        ? {
            label: "CONTEXT WINDOW",
            value: `${formatNumber(model.contextWindow)} tokens`,
          }
        : null,
      {
        label: "LICENSE",
        value: licenseLabel[model.licenseType] ?? model.licenseType,
      },
      {
        label: "MODALITY",
        value: <span className="capitalize">{model.type}</span>,
      },
    ] as ({ label: string; value: ReactNode } | null)[]
  ).filter(Boolean) as { label: string; value: ReactNode }[];

  return (
    <div className="font-display bg-canvas">
      <DetailHero
        backHref={`/${segment}`}
        backLabel={`Back to ${label}`}
        crumbs={[{ label, href: `/${segment}` }, { label: model.name }]}
        tile={initials(model.companyName)}
        title={model.name}
        pills={
          <>
            <HeroPill dot>{model.companyName}</HeroPill>
            <HeroPill>
              {licenseLabel[model.licenseType] ?? model.licenseType}
            </HeroPill>
            {model.vidyaAiCertified && <HeroPill>VIDYA AI CERTIFIED</HeroPill>}
          </>
        }
        lede={model.shortDescription}
        actions={
          model.website ? (
            <a
              href={model.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-[10px] bg-brand text-white text-[14.5px] font-bold shadow-[0_20px_40px_-16px_rgba(160,114,47,.85)] transition-[background,transform] duration-200 hover:bg-[#c79a55] hover:-translate-y-0.5"
            >
              Visit Website
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg>
            </a>
          ) : null
        }
      />

      <DetailSection className="pt-14 pb-2">
        <Reveal>
          <SectionEyebrow>SPECIFICATIONS</SectionEyebrow>
          <div className="mt-6">
            <SpecGrid specs={specs} />
          </div>
        </Reveal>
      </DetailSection>

      <ProseCards eyebrow="ABOUT THIS MODEL" paragraphs={paragraphs} />

      <ServiceCards email={email} />
    </div>
  );
}
