import { ExternalLink, Image, Layers, Mic, Type } from "lucide-react";

import { DetailShell } from "@/components/detail/detail-shell";
import { Badge } from "@/components/ui/badge";
import { buttonClasses } from "@/components/ui/button";
import { formatNumber, initials } from "@/lib/utils";
import type { ModelDetail, ModelKind } from "@/lib/types";

const kinds: Record<ModelKind, { segment: string; label: string }> = {
  llm: { segment: "large-language-models", label: "Large Language Models" },
  slm: { segment: "small-language-models", label: "Small Language Models" },
};

/** Colour + glyph per modality, keyed on the API's lowercase `type`. */
const typeStyles: Record<string, { className: string; Icon: typeof Type }> = {
  text: { className: "bg-blue-100 text-blue-700", Icon: Type },
  multimodal: { className: "bg-emerald-100 text-emerald-700", Icon: Layers },
  voice: { className: "bg-amber-100 text-amber-700", Icon: Mic },
  image: { className: "bg-violet-100 text-violet-700", Icon: Image },
};

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <span className="font-semibold text-foreground capitalize">{value}</span>
    </div>
  );
}

export function ModelDetailPage({
  model,
  kind,
}: {
  model: ModelDetail;
  kind: ModelKind;
}) {
  const { segment, label } = kinds[kind];
  const typeStyle = typeStyles[model.type?.toLowerCase()] ?? typeStyles.text;
  const TypeIcon = typeStyle.Icon;

  const metrics = [
    ...(model.parameters
      ? [{ label: "Parameters", value: model.parameters }]
      : []),
    // A zero context window is missing data rather than a real value.
    ...(model.contextWindow
      ? [
          {
            label: "Context Window",
            value: `${formatNumber(model.contextWindow)} tokens`,
          },
        ]
      : []),
    { label: "License", value: model.licenseType.replace("-", " ") },
  ];

  return (
    <DetailShell
      crumbs={[
        { label, href: `/${segment}` },
        { label: model.name },
      ]}
      backHref={`/${segment}`}
      backLabel={`Back to ${label}`}
      shareTitle={`${model.name} — ${label}`}
      sharePath={`/${segment}/${model.id}`}
      context={model.name}
    >
      <div className="flex items-start gap-4 mb-3">
        {/* Model avatars key off the vendor, e.g. ZhipuAI → "ZH". */}
        <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0 border border-primary/10">
          {initials(model.companyName)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-foreground">{model.name}</h1>
            <span
              className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full ${typeStyle.className}`}
            >
              <TypeIcon className="w-3 h-3" />
              {model.type}
            </span>
            <Badge variant="secondary" className="text-xs font-semibold">
              {model.licenseType === "open-source"
                ? "Open Source"
                : "Proprietary"}
            </Badge>
          </div>
          <p className="text-muted-foreground text-sm">{model.companyName}</p>
        </div>
      </div>

      {(model.longDescription || model.shortDescription) && (
        <div
          className="text-sm text-muted-foreground leading-relaxed mb-4 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_strong]:text-foreground"
          dangerouslySetInnerHTML={{
            __html: model.longDescription || `<p>${model.shortDescription}</p>`,
          }}
        />
      )}

      <div className="flex flex-wrap gap-4 text-sm mb-4">
        {metrics.map((metric, index) => (
          <div key={metric.label} className="flex items-center gap-4">
            {index > 0 && <div className="w-px h-8 bg-border" />}
            <Metric label={metric.label} value={metric.value} />
          </div>
        ))}
      </div>

      {model.website && (
        <a
          href={model.website}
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
