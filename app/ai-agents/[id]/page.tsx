import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BreadcrumbJsonLd } from "@/components/catalog/breadcrumb";
import { SolutionList } from "@/components/detail/solution-list";
import { CELL } from "@/components/interactive-grid";
import { getAgentSolutions, listAgents } from "@/lib/data";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return listAgents().map((agent) => ({ id: agent.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const detail = getAgentSolutions(id);
  if (!detail) return { title: "Use case not found | VIDYA AI BANK" };

  return {
    title: `${detail.agent.name} | AI Agents | VIDYA AI BANK`,
    description: detail.agent.shortDescription,
  };
}

const darkGrid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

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

const BotGlyph = () => (
  <>
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v4" />
    <path d="M8 16h.01" />
    <path d="M16 16h.01" />
  </>
);

/** Splits a title so the second half can take the gradient treatment. */
function splitTitle(name: string): [string, string] {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return [name, ""];
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

function StatRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 px-5 py-[18px] bg-white/[.05] transition-colors duration-300 hover:bg-white/10">
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#dcbe84"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden
      >
        {icon}
      </svg>
      <span className="flex-1 text-[11px] font-bold tracking-[.1em] text-[#e5d8c4]/[.72]">
        {label}
      </span>
      <span className="text-[15px] font-extrabold tracking-[-0.02em] whitespace-nowrap text-white">
        {value}
      </span>
    </div>
  );
}

export default async function AgentUseCasePage({ params }: Params) {
  const { id } = await params;
  const detail = getAgentSolutions(id);
  if (!detail) notFound();

  const { agent, availableSolutions } = detail;
  const [head, tail] = splitTitle(agent.name);

  const crumbs = [
    { label: "AI Agents", href: "/ai-agents" },
    { label: agent.name },
  ];

  return (
    <div className="font-display bg-canvas">
      <BreadcrumbJsonLd items={crumbs} />

      <header
        className="relative overflow-hidden px-5 sm:px-10 pt-16 pb-14"
        style={{
          background:
            "linear-gradient(152deg, #241408 0%, #4a2e17 52%, #7d5423 100%)",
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
          <div className="flex items-center gap-4 sm:gap-[18px] flex-wrap pb-5 border-b border-white/[.12] animate-rise-in">
            <Link
              href="/ai-agents"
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
              Back to AI Agents
            </Link>
            <span className="hidden sm:block w-px h-[18px] bg-white/[.18]" />
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 flex-wrap"
            >
              <Link
                href="/"
                className="text-[12.5px] font-semibold text-[#dfd0bb]/60 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Chevron />
              <Link
                href="/ai-agents"
                className="text-[12.5px] font-semibold text-[#dfd0bb]/60 hover:text-white transition-colors"
              >
                AI Agents
              </Link>
              <Chevron />
              <span className="text-[12.5px] font-bold text-white">
                {agent.name}
              </span>
            </nav>
          </div>

          <div
            className="mt-11 grid grid-cols-1 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] gap-10 lg:gap-14 items-end animate-rise-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-2.5 pl-[11px] pr-3.5 py-1.5 rounded-full bg-white/[.11] border border-white/20">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#dcbe84"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <BotGlyph />
                  </svg>
                  <span className="text-xs font-bold tracking-[.06em] uppercase text-[#f5ede0]/[.92]">
                    {agent.category}
                  </span>
                </span>
                <span className="text-[11.5px] font-bold tracking-[.12em] text-[#e8dcc9]/[.88]">
                  AI AGENT USE CASE
                </span>
              </div>

              <h1 className="mt-5 text-[34px] sm:text-[46px] lg:text-[54px] leading-[.96] tracking-[-0.044em] font-bold text-white">
                {head}
                {tail && (
                  <>
                    <br />
                    <span
                      style={{
                        background: "linear-gradient(96deg, #ffffff, #e3c994)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {tail}
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-[560px] text-[16.5px] leading-[1.62] text-[#e8dcc9]/[.74]">
                {agent.shortDescription}
              </p>

              <div className="mt-7 flex gap-2.5 flex-wrap">
                <a
                  href="#solutions"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white text-ink text-sm font-bold transition-[transform,box-shadow] duration-[250ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-18px_rgba(0,0,0,.5)]"
                >
                  View Solutions
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#8a6127"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3.5 border border-white/[.34] text-white text-sm font-bold transition-[background,border-color] duration-[250ms] hover:bg-white/[.12] hover:border-white"
                >
                  Request a Demo
                </Link>
              </div>
            </div>

            {/*
              Only the counts the API actually returns. The source design also
              showed a deployment SLA and security certifications; that data
              does not exist, so those rows are left out rather than invented.
            */}
            <div className="flex flex-col gap-px bg-white/[.14] border border-white/[.14]">
              <StatRow
                label="AVAILABLE VENDORS"
                value={agent.totalVendorSolutions}
                icon={
                  <>
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  </>
                }
              />
              <StatRow
                label="VIDYA AI CERTIFIED"
                value={agent.totalCertified}
                icon={
                  <>
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                    <path d="m9 12 2 2 4-4" />
                  </>
                }
              />
              <StatRow
                label="CATEGORY"
                value={<span className="text-[13px]">{agent.category}</span>}
                icon={<BotGlyph />}
              />
            </div>
          </div>
        </div>
      </header>

      <SolutionList agentId={id} solutions={availableSolutions} />
    </div>
  );
}
