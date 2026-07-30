import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CapCard, CapRule, CapTint, capAccents } from "@/components/cap-card";
import { BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { ShareLink } from "@/components/detail/share-link";
import { CELL } from "@/components/interactive-grid";
import { Reveal } from "@/components/reveal";
import { getContactConfig, getSolution, listSolutionIds } from "@/lib/data";
import { initials } from "@/lib/utils";

type Params = { params: Promise<{ id: string; solutionId: string }> };

export function generateStaticParams() {
  return listSolutionIds().flatMap((solutionId) => {
    const detail = getSolution(solutionId);
    return detail ? [{ id: detail.parent.agentId, solutionId }] : [];
  });
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { solutionId } = await params;
  const detail = getSolution(solutionId);
  if (!detail) return { title: "Solution not found | VIDYA AI BANK" };

  return {
    title: `${detail.solution.name} | VIDYA AI BANK`,
    description: detail.solution.shortDescription,
  };
}

const darkGrid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

const lightGrid =
  "linear-gradient(rgba(89,59,39,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(89,59,39,.045) 1px, transparent 1px)";

const Chevron = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="rgba(223,208,187,.4)"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

/** `"Insight Agents by LuMay"` → product and vendor halves. */
function splitVendor(name: string): [string, string | null] {
  const match = /^(.*?)\s+by\s+(.+)$/i.exec(name.trim());
  return match ? [match[1], match[2]] : [name, null];
}

/** The CMS stores the long description as HTML paragraphs. */
function paragraphs(html: string | null): string[] {
  if (!html) return [];
  return html
    .split(/<\/p>/i)
    .map((chunk) =>
      chunk
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .trim(),
    )
    .filter(Boolean);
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

export default async function VendorSolutionPage({ params }: Params) {
  const { id, solutionId } = await params;
  const detail = getSolution(solutionId);
  // Guard against a solution id that belongs to a different use case.
  if (!detail || detail.parent.agentId !== id) notFound();

  const { parent, solution } = detail;
  const [product, vendor] = splitVendor(solution.name);
  const capabilities = paragraphs(solution.longDescription);
  const { email } = getContactConfig().support;

  const crumbs = [
    { label: "AI Agents", href: "/ai-agents" },
    { label: parent.agentName, href: `/ai-agents/${id}` },
    { label: solution.name },
  ];

  return (
    <div className="font-display bg-canvas">
      <BreadcrumbJsonLd items={crumbs} />

      {/* ------------------------------------------------------------ hero */}
      <header
        className="relative overflow-hidden px-5 sm:px-10 pt-16 pb-20"
        style={{
          background:
            "linear-gradient(158deg, #1f1207 0%, #3a2312 46%, #6a4520 78%, #8a5c28 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: darkGrid,
            backgroundSize: `${CELL}px ${CELL}px`,
            maskImage:
              "radial-gradient(140% 130% at 25% 0%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(140% 130% at 25% 0%, #000 40%, transparent 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-[200px] right-[4%] w-[660px] h-[540px] animate-glow-drift"
          style={{
            background:
              "radial-gradient(circle, rgba(199,154,85,.24), transparent 66%)",
          }}
        />

        <div className="relative max-w-[1240px] mx-auto">
          <div className="flex items-center justify-between gap-4 flex-wrap pb-5 border-b border-white/[.12] animate-rise-in">
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                href={`/ai-agents/${id}`}
                className="inline-flex items-center gap-2.5 pl-3 pr-[15px] py-2 border border-white/[.24] bg-white/[.08] text-[12.5px] font-bold text-[#f5ede0]/[.92] transition-[background,border-color,color] duration-[250ms] hover:bg-white/[.16] hover:border-white/50 hover:text-white"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                Back to {parent.agentName}
              </Link>
              <nav
                aria-label="Breadcrumb"
                className="hidden md:flex items-center gap-2 flex-wrap"
              >
                <Link
                  href="/ai-agents"
                  className="text-[12.5px] font-semibold text-[#dfd0bb]/60 hover:text-white transition-colors"
                >
                  AI Agents
                </Link>
                <Chevron />
                <Link
                  href={`/ai-agents/${id}`}
                  className="text-[12.5px] font-semibold text-[#dfd0bb]/60 hover:text-white transition-colors"
                >
                  {parent.agentName}
                </Link>
                <Chevron />
                <span className="text-[12.5px] font-bold text-white">
                  {product}
                </span>
              </nav>
            </div>

            <ShareLink />
          </div>

          <div
            className="mt-11 max-w-[940px] animate-rise-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div className="flex items-center gap-6 flex-wrap">
              <span className="relative grid place-items-center shrink-0 w-[92px] h-[92px] rounded-[20px] bg-linear-to-br from-white/20 to-white/5 border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,.4),0_26px_50px_-22px_rgba(28,17,10,.9)] backdrop-blur-sm">
                <span
                  aria-hidden
                  className="absolute inset-[5px] rounded-[15px] shadow-[inset_0_1px_0_rgba(255,255,255,.35)]"
                  style={{
                    background: "linear-gradient(150deg, #c79a55, #7c5522)",
                  }}
                />
                <span className="relative text-[29px] font-extrabold tracking-[-0.03em] text-white">
                  {initials(solution.name)}
                </span>
              </span>

              <div className="min-w-0">
                <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] leading-[.99] tracking-[-0.044em] font-bold text-white">
                  {product}
                  {vendor && (
                    <>
                      {" "}
                      <span className="font-normal text-white/45">by</span>{" "}
                      <span
                        style={{
                          background:
                            "linear-gradient(96deg, #ffffff, #e3c994)",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {vendor}
                      </span>
                    </>
                  )}
                </h1>
                <span className="mt-4 inline-flex items-center gap-2.5 pl-3 pr-[15px] py-[7px] rounded-full bg-white/[.09] border border-white/20 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d9b678] animate-blink" />
                  <span className="text-xs font-bold tracking-[.1em] text-[#f5ede0]/[.92]">
                    {parent.agentName} · {parent.categoryName}
                  </span>
                </span>
              </div>
            </div>

            <p className="mt-8 max-w-[830px] text-[20px] sm:text-[24px] lg:text-[27px] leading-[1.38] tracking-[-0.026em] font-semibold text-[#f7f0e4]/95">
              {solution.shortDescription}
            </p>

            <div className="mt-7 flex items-center gap-3 flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-[10px] bg-brand text-white text-[14.5px] font-bold shadow-[0_20px_40px_-16px_rgba(160,114,47,.85)] transition-[background,transform] duration-200 hover:bg-[#c79a55] hover:-translate-y-0.5"
              >
                Request Demo
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              {solution.website && (
                <a
                  href={solution.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-[15px] rounded-[10px] bg-white/[.08] border border-white/[.22] text-[14.5px] font-bold text-[#f7f0e4]/[.94] backdrop-blur-sm transition-[background,transform] duration-200 hover:bg-white/[.18] hover:-translate-y-0.5"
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
              )}
            </div>
          </div>
        </div>
      </header>

      {/* ---------------------------------------------------- capabilities */}
      {capabilities.length > 0 && (
        <section className="relative px-5 sm:px-10 pt-[78px] pb-[84px]">
          <div
            aria-hidden
            className="absolute inset-0 overflow-hidden pointer-events-none"
          >
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: lightGrid,
                backgroundSize: `${CELL}px ${CELL}px`,
                maskImage:
                  "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
                WebkitMaskImage:
                  "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
              }}
            />
            <div
              className="absolute -top-[160px] left-1/2 -translate-x-1/2 w-[980px] h-[500px]"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(160,114,47,.15), transparent 68%)",
              }}
            />
          </div>

          <div className="relative max-w-[1240px] mx-auto">
            <Reveal>
              <div className="flex items-center gap-2.5">
                <span className="w-[22px] h-0.5 bg-brand" />
                <span className="text-[11px] font-extrabold tracking-[.16em] text-brand">
                  KEY CAPABILITIES
                </span>
              </div>
            </Reveal>

            {capabilities.length >= 3 ? (
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {capabilities.map((text, index) => {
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
              /* One or two paragraphs read better as prose than as lone cards. */
              <div className="mt-7 max-w-[900px] rounded-2xl bg-white border border-[rgba(89,59,39,.09)] shadow-[0_22px_46px_-32px_rgba(46,29,18,.3)] px-8 py-9 flex flex-col gap-4">
                {capabilities.map((text, index) => (
                  <p
                    key={index}
                    className="text-[15.5px] leading-[1.8] text-[#6e5a44]"
                  >
                    {text}
                  </p>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* -------------------------------------------------------- services */}
      <section className="relative overflow-hidden bg-white px-5 sm:px-10 pt-[78px] pb-[92px] border-t border-[#ede6db]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: lightGrid,
            backgroundSize: `${CELL}px ${CELL}px`,
            maskImage:
              "radial-gradient(110% 100% at 50% 0%, #000 32%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(110% 100% at 50% 0%, #000 32%, transparent 90%)",
          }}
        />

        <div className="relative max-w-[1240px] mx-auto">
          <Reveal>
            <div className="flex items-center gap-2.5">
              <span className="w-[22px] h-0.5 bg-brand" />
              <span className="text-[11px] font-extrabold tracking-[.16em] text-brand">
                NEXT STEPS
              </span>
            </div>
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
        </div>
      </section>
    </div>
  );
}
