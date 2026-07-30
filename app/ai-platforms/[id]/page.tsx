import type { Metadata } from "next";
import { notFound } from "next/navigation";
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
import { getContactConfig, getPlatform, listPlatformIds } from "@/lib/data";
import { initials } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listPlatformIds().map((id) => ({ id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const platform = getPlatform(id);
  if (!platform) return { title: "Platform not found | VIDYA AI BANK" };

  return {
    title: `${platform.name} | VIDYA AI BANK`,
    description: platform.shortDescription,
  };
}

const licenseLabel: Record<string, string> = {
  "open-source": "Open Source",
  proprietary: "Proprietary",
};

export default async function AiPlatformPage({ params }: Params) {
  const { id } = await params;
  const platform = getPlatform(id);
  if (!platform) notFound();

  const paragraphs = toParagraphs(platform.longDescription);
  const email = getContactConfig().support.email;

  const specs = (
    [
      { label: "VENDOR", value: platform.companyName },
      {
        label: "LICENSE",
        value: licenseLabel[platform.licenseType] ?? platform.licenseType,
      },
      platform.targetAudience
        ? { label: "BUILT FOR", value: platform.targetAudience }
        : null,
      platform.features.length
        ? { label: "CAPABILITIES", value: `${platform.features.length} listed` }
        : null,
    ] as ({ label: string; value: ReactNode } | null)[]
  ).filter(Boolean) as { label: string; value: ReactNode }[];

  return (
    <div className="font-display bg-canvas">
      <DetailHero
        backHref="/ai-platforms"
        backLabel="Back to AI Platforms"
        crumbs={[
          { label: "AI Platforms", href: "/ai-platforms" },
          { label: platform.name },
        ]}
        tile={initials(platform.name)}
        title={platform.name}
        pills={
          <>
            <HeroPill dot>{platform.companyName}</HeroPill>
            <HeroPill>
              {licenseLabel[platform.licenseType] ?? platform.licenseType}
            </HeroPill>
            {platform.vidyaAiCertified && (
              <HeroPill>VIDYA AI CERTIFIED</HeroPill>
            )}
          </>
        }
        lede={platform.shortDescription}
        actions={
          platform.website ? (
            <a
              href={platform.website}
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
          <SectionEyebrow>AT A GLANCE</SectionEyebrow>
          <div className="mt-6">
            <SpecGrid specs={specs} />
          </div>
        </Reveal>
      </DetailSection>

      {platform.features.length > 0 && (
        <DetailSection className="pt-14 pb-2">
          <Reveal>
            <SectionEyebrow>CAPABILITIES</SectionEyebrow>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {platform.features.map((feature) => (
                <span
                  key={feature}
                  className="px-4 py-2.5 rounded-full bg-white border border-[rgba(89,59,39,.1)] text-[13px] font-bold text-ink-soft shadow-[0_10px_24px_-20px_rgba(46,29,18,.5)]"
                >
                  {feature}
                </span>
              ))}
            </div>
          </Reveal>
        </DetailSection>
      )}

      <ProseCards eyebrow="ABOUT THIS PLATFORM" paragraphs={paragraphs} />

      <ServiceCards email={email} />
    </div>
  );
}
