import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";

import { DetailShell } from "@/components/detail/detail-shell";
import { buttonClasses } from "@/components/ui/button";
import { getPlatform, listPlatformIds } from "@/lib/data";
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

export default async function AiPlatformPage({ params }: Params) {
  const { id } = await params;
  const platform = getPlatform(id);
  if (!platform) notFound();

  return (
    <DetailShell
      crumbs={[
        { label: "AI Platforms", href: "/ai-platforms" },
        { label: platform.name },
      ]}
      backHref="/ai-platforms"
      backLabel="Back to AI Platforms"
      shareTitle={`${platform.name} — AI Platform`}
      sharePath={`/ai-platforms/${platform.id}`}
      context={platform.name}
    >
      <div className="flex items-start gap-4 mb-3">
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0 border border-primary/10">
          {initials(platform.name)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-foreground">
              {platform.name}
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">
            {platform.companyName}
          </p>
        </div>
      </div>

      {(platform.longDescription || platform.shortDescription) && (
        <div
          className="text-sm text-muted-foreground leading-relaxed mb-4 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-foreground"
          dangerouslySetInnerHTML={{
            __html:
              platform.longDescription ?? `<p>${platform.shortDescription}</p>`,
          }}
        />
      )}

      {platform.targetAudience && (
        <div className="flex flex-wrap gap-4 text-sm mb-4">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">
                Target Audience
              </span>
              <span className="font-semibold text-foreground capitalize">
                {platform.targetAudience}
              </span>
            </div>
          </div>
        </div>
      )}

      {platform.features.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {platform.features.map((feature) => (
            <span
              key={feature}
              className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground font-medium"
            >
              {feature}
            </span>
          ))}
        </div>
      )}

      {platform.website && (
        <a
          href={platform.website}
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
