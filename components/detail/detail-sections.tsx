import Link from "next/link";
import type { ReactNode } from "react";

import { CapCard, CapRule, CapTint, capAccents } from "@/components/cap-card";
import { CELL } from "@/components/interactive-grid";
import { Reveal } from "@/components/reveal";

const lightGrid =
  "linear-gradient(rgba(89,59,39,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(89,59,39,.045) 1px, transparent 1px)";

/** Small-caps section label with the short accent rule. */
export function SectionEyebrow({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-[22px] h-0.5 bg-brand" />
      <span className="text-[11px] font-extrabold tracking-[.16em] text-brand">
        {children}
      </span>
    </div>
  );
}

/** Tinted band with the blueprint grid, used between the hero and the footer. */
export function DetailSection({
  children,
  white,
  className,
}: {
  children: ReactNode;
  white?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden px-5 sm:px-10 ${white ? "bg-white border-t border-[#ede6db]" : ""} ${className ?? "pt-[78px] pb-[84px]"}`}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: lightGrid,
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage:
            "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
          WebkitMaskImage:
            "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
        }}
      />
      <div className="relative max-w-[1240px] mx-auto">{children}</div>
    </section>
  );
}

/** Hairline stat grid — parameters, context window, licence, and so on. */
export function SpecGrid({
  specs,
}: {
  specs: { label: string; value: ReactNode }[];
}) {
  if (specs.length === 0) return null;

  // Columns track the number of specs, so a 3-spec model never leaves a
  // blank fourth cell sitting in the grid.
  const columns =
    {
      1: "grid-cols-1",
      2: "grid-cols-1 sm:grid-cols-2",
      3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    }[specs.length] ?? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div
      className={`grid ${columns} gap-px bg-[rgba(89,59,39,.1)] border border-[rgba(89,59,39,.1)] rounded-2xl overflow-hidden shadow-[0_30px_60px_-44px_rgba(46,29,18,.45)]`}
    >
      {specs.map((spec) => (
        <div
          key={spec.label}
          className="group relative overflow-hidden px-7 pt-[26px] pb-7 bg-white transition-colors duration-300 hover:bg-[#fdfbf7]"
        >
          <span
            aria-hidden
            className="absolute top-0 left-0 right-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
            style={{ background: "linear-gradient(90deg, #8a6127, #d7b372)" }}
          />
          <div className="text-[11px] font-extrabold tracking-[.12em] text-[#79654f]">
            {spec.label}
          </div>
          <div className="mt-2.5 text-[19px] font-extrabold tracking-[-0.025em] text-[#2e1d12] break-words">
            {spec.value}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Long-form copy from the CMS. Three or more paragraphs read well as cards;
 * fewer would look sparse, so they fall back to a single prose panel.
 */
export function ProseCards({
  eyebrow,
  paragraphs,
}: {
  eyebrow: string;
  paragraphs: string[];
}) {
  if (paragraphs.length === 0) return null;

  return (
    <DetailSection>
      <Reveal>
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
      </Reveal>

      {paragraphs.length >= 3 ? (
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {paragraphs.map((text, index) => {
            const accent = capAccents[index % capAccents.length];
            return (
              <CapCard
                key={index}
                color={accent.color}
                dark={accent.dark}
                className="px-[30px] pt-8 pb-[34px]"
                tile={
                  <span className="text-base font-extrabold text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                }
                badge={<CapTint color={accent.color} />}
              >
                <span className="relative mt-6 block">
                  <CapRule />
                </span>
                <p className="relative mt-4 text-[15px] leading-[1.74] text-[#6e5a44]">
                  {text}
                </p>
              </CapCard>
            );
          })}
        </div>
      ) : (
        <div className="mt-7 max-w-[900px] rounded-2xl bg-white border border-[rgba(89,59,39,.09)] shadow-[0_22px_46px_-32px_rgba(46,29,18,.3)] px-8 py-9 flex flex-col gap-4">
          {paragraphs.map((text, index) => (
            <p
              key={index}
              className="text-[15.5px] leading-[1.8] text-[#6e5a44]"
            >
              {text}
            </p>
          ))}
        </div>
      )}
    </DetailSection>
  );
}

const serviceCards = [
  {
    title: "Request In-Person Demo",
    body: "See it live with our solutions team.",
    icon: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
      </>
    ),
  },
  {
    title: "Installation & Maintenance",
    body: "Expert deployment and ongoing support.",
    icon: (
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    ),
  },
  {
    title: "Request Training",
    body: "Custom training programs for your team.",
    icon: (
      <>
        <path d="M21.42 10.92a1 1 0 0 0 0-1.84l-8.58-3.91a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </>
    ),
  },
];

/** "Ready to get started?" — the three support routes, on every detail page. */
export function ServiceCards({ email }: { email: string }) {
  return (
    <DetailSection white className="pt-[78px] pb-[92px]">
      <Reveal>
        <SectionEyebrow>NEXT STEPS</SectionEyebrow>
        <h2 className="mt-3.5 text-[30px] sm:text-[38px] leading-[1.06] tracking-[-0.034em] font-extrabold text-ink">
          Ready to get started?
        </h2>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
        {serviceCards.map((card, index) => {
          const accent = capAccents[index % capAccents.length];
          return (
            <Link key={card.title} href="/contact" className="contents">
              <CapCard
                color={accent.color}
                dark={accent.dark}
                className="px-[30px] pt-8 pb-[34px] cursor-pointer"
                tile={
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {card.icon}
                  </svg>
                }
                badge={<CapTint color={accent.color} />}
              >
                <h3 className="relative mt-6 text-[19.5px] font-bold tracking-[-0.024em] text-ink">
                  {card.title}
                </h3>
                <span className="relative mt-4 block">
                  <CapRule />
                </span>
                <p className="relative mt-4 text-[15px] leading-[1.74] text-[#6e5a44]">
                  {card.body}
                </p>
              </CapCard>
            </Link>
          );
        })}
      </div>

      <p className="relative mt-8 text-sm text-ink-muted">
        Prefer email?{" "}
        <a
          href={`mailto:${email}`}
          className="font-semibold text-brand hover:text-brand-strong transition-colors"
        >
          {email}
        </a>
      </p>
    </DetailSection>
  );
}

/** Strips the CMS's HTML wrapper into plain paragraphs. */
export function toParagraphs(html: string | null): string[] {
  if (!html) return [];
  return html
    .split(/<\/p>|<br\s*\/?>/i)
    .map((chunk) =>
      chunk
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&#39;|&rsquo;/g, "'")
        .replace(/&quot;/g, '"')
        .trim(),
    )
    .filter(Boolean);
}
