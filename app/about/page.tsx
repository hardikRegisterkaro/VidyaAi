import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { CountUp } from "@/components/count-up";
import { CELL } from "@/components/interactive-grid";
import { Reveal } from "@/components/reveal";
import { getContactConfig, getStats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | VIDYA AI BANK",
  description:
    "Vidya AI Bank is a curated marketplace for enterprise AI — discover, evaluate, and deploy AI Agents, language models, and platforms.",
};

const lightGrid = (alpha: number) =>
  `linear-gradient(rgba(89,59,39,${alpha}) 1px, transparent 1px), linear-gradient(90deg, rgba(89,59,39,${alpha}) 1px, transparent 1px)`;

const darkGrid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

const Arrow = ({ stroke = "currentColor" }: { stroke?: string }) => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

/** Small-caps label with the short accent rule beside it. */
function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`w-[22px] h-0.5 ${light ? "bg-[#d9b678]" : "bg-brand"}`}
      />
      <span
        className={`text-[11px] font-extrabold tracking-[.16em] ${light ? "text-[#d9b678]" : "text-brand"}`}
      >
        {children}
      </span>
    </div>
  );
}

/**
 * White card shared by the mission/vision pair and the process steps —
 * gradient tile, colour wash, and a top bar that wipes in on hover.
 */
function CapCard({
  color,
  dark,
  tile,
  badge,
  children,
  className,
}: {
  color: string;
  dark: string;
  tile: ReactNode;
  /** Right-hand slot: a MISSION/VISION label, or the step rule. */
  badge: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl flex flex-col bg-white border border-[rgba(89,59,39,.09)] shadow-[0_22px_46px_-32px_rgba(46,29,18,.3)] transition-[transform,box-shadow,border-color] duration-[380ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-[rgba(89,59,39,.16)] hover:shadow-[0_36px_70px_-34px_rgba(46,29,18,.42)] ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-55 transition-opacity duration-[400ms] group-hover:opacity-100"
        style={{
          background: `radial-gradient(120% 90% at 100% 0%, ${color}1a, transparent 62%)`,
        }}
      />
      <span
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, ${color}, ${dark})` }}
      />

      <div className="relative flex items-center justify-between gap-4">
        <div
          className="grid place-items-center w-[50px] h-[50px] rounded-[14px] transition-transform duration-[380ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
          style={{
            background: `linear-gradient(150deg, ${color}, ${dark})`,
            boxShadow: `0 14px 26px -12px ${color}, inset 0 1px 0 rgba(255,255,255,.4)`,
          }}
        >
          {tile}
        </div>
        {badge}
      </div>

      {children}
    </div>
  );
}

const Rule = () => (
  <span
    aria-hidden
    className="relative block h-px"
    style={{
      background:
        "linear-gradient(90deg, rgba(89,59,39,.14), rgba(89,59,39,0))",
    }}
  />
);

const processSteps = [
  {
    color: "#8a6127",
    dark: "#7c5522",
    title: "Curate the catalog",
    body: "Every solution is filed under the use case it actually solves, described in the same structure, and kept current with its vendor.",
    icon: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </>
    ),
  },
  {
    color: "#6e7a46",
    dark: "#566034",
    title: "Support the evaluation",
    body: "Demos, security questions, and integration checks run through one team, so comparisons stay apples to apples.",
    icon: (
      <>
        <path d="M9 12.5 11.2 15 15.5 9.5" />
        <circle cx="12" cy="12" r="9.2" />
      </>
    ),
  },
  {
    color: "#8a5a3c",
    dark: "#6b4229",
    title: "See it through deployment",
    body: "Installation, maintenance, and team training are arranged alongside the vendor — the pilot does not end at the demo.",
    icon: (
      <>
        <path d="M12 3v4" />
        <rect x="4" y="7" width="16" height="13" rx="2" />
        <path d="M9 13h6" />
      </>
    ),
  },
];

const values = [
  {
    title: "Vendor-neutral",
    body: "Placement is never sold. Listings are ordered by fit to the use case.",
  },
  {
    title: "Claims traced back",
    body: "Capabilities come from the vendor's own documentation, not our copywriting.",
  },
  {
    title: "Security up front",
    body: "Compliance posture and data residency are part of the listing, not an afterthought.",
  },
  {
    title: "One point of contact",
    body: "The same team stays with you from shortlist through rollout.",
  },
];

export default function AboutPage() {
  const stats = getStats();
  const { email } = getContactConfig().support;

  // Counts come from the live catalog rather than the mock's placeholders.
  const statCells = [
    {
      value: stats.totalCategories,
      suffix: "",
      title: "Product categories",
      body: "Agents, LLMs, SLMs, and platforms.",
    },
    {
      value: stats.totalUseCases,
      suffix: "+",
      title: "Curated use cases",
      body: "Each filed under a real business problem.",
    },
    {
      value: 100,
      suffix: "%",
      title: "Vendor-verified listings",
      body: "Reviewed with the vendor before publishing.",
    },
    {
      value: 1,
      suffix: "",
      title: "Point of contact",
      body: "From shortlist through rollout.",
    },
  ];

  return (
    <div className="font-display bg-canvas">
      {/* ------------------------------------------------------------ hero */}
      <header
        className="relative overflow-hidden px-5 sm:px-10 pt-20 pb-24"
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
              "radial-gradient(circle, rgba(199,154,85,.22), transparent 66%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(120% 85% at 50% 40%, rgba(0,0,0,0) 42%, rgba(24,15,9,.42) 100%)",
          }}
        />

        <div className="relative max-w-[1240px] mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 flex-wrap pb-5 border-b border-white/[.12] animate-rise-in"
          >
            <Link
              href="/"
              className="text-[12.5px] font-semibold text-[#e5d8c4]/[.66] hover:text-white transition-colors"
            >
              Home
            </Link>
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
            <span className="text-[12.5px] font-bold text-white">About Us</span>
          </nav>

          <div
            className="mt-11 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] gap-10 lg:gap-16 items-end animate-rise-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div>
              <span className="inline-flex items-center gap-2.5 pl-3 pr-[15px] py-[7px] rounded-full bg-white/[.09] border border-white/20 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d9b678] animate-blink" />
                <span className="text-[11.5px] font-extrabold tracking-[.14em] text-[#f5ede0]/[.92]">
                  ABOUT US
                </span>
              </span>

              <h1
                className="mt-[22px] text-[34px] sm:text-[46px] lg:text-[56px] leading-[.99] tracking-[-0.045em] font-bold text-white"
                style={{ textShadow: "0 6px 30px rgba(28,17,10,.45)" }}
              >
                The enterprise front door to{" "}
                <span
                  style={{
                    background: "linear-gradient(96deg, #ffffff, #e3c994)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  applied AI
                </span>
              </h1>

              <p className="mt-6 max-w-[660px] text-[17px] sm:text-[19px] leading-[1.62] text-[#ede1cc]/[.84]">
                Vidya AI Bank is a curated marketplace for enterprise AI. We
                help teams discover, evaluate, and deploy AI Agents, language
                models, and platforms — with the vendor detail procurement
                actually needs.
              </p>

              <div className="mt-9 flex items-center gap-3 flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-[10px] bg-brand text-white text-[14.5px] font-bold shadow-[0_20px_40px_-16px_rgba(160,114,47,.85)] transition-[background,transform,box-shadow] duration-200 hover:bg-[#c79a55] hover:-translate-y-0.5"
                >
                  Talk to Our Team
                  <Arrow />
                </Link>
                <Link
                  href="/ai-agents"
                  className="inline-flex items-center gap-2.5 px-6 py-[15px] rounded-[10px] bg-white/[.08] border border-white/[.22] text-[14.5px] font-bold text-[#f7f0e4]/[.94] backdrop-blur-sm transition-[background,transform] duration-200 hover:bg-white/[.18] hover:-translate-y-0.5"
                >
                  Browse the Catalog
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-px bg-white/[.12] border border-white/[.16] rounded-[14px] overflow-hidden backdrop-blur-md">
              <div className="px-6 py-[22px] bg-white/[.06]">
                <div className="text-[11px] font-extrabold tracking-[.14em] text-[#d9b678]">
                  CATEGORIES
                </div>
                <div className="mt-2 text-[15px] font-semibold text-white">
                  AI Agents · LLMs · SLMs · Platforms
                </div>
              </div>
              <div className="px-6 py-[22px] bg-white/[.06]">
                <div className="text-[11px] font-extrabold tracking-[.14em] text-[#d9b678]">
                  BUILT FOR
                </div>
                <div className="mt-2 text-[15px] font-semibold text-white">
                  Enterprise buyers &amp; solution vendors
                </div>
              </div>
              <div className="px-6 py-[22px] bg-white/[.06]">
                <div className="text-[11px] font-extrabold tracking-[.14em] text-[#d9b678]">
                  GET IN TOUCH
                </div>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block text-[15px] font-semibold text-white hover:text-[#e3c994] transition-colors break-all"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ----------------------------------------------------------- stats */}
      <section className="relative px-5 sm:px-10">
        <div className="relative max-w-[1240px] mx-auto">
          <div className="-mt-[54px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(89,59,39,.1)] border border-[rgba(89,59,39,.1)] rounded-2xl overflow-hidden shadow-[0_40px_80px_-44px_rgba(46,29,18,.45)]">
            {statCells.map((cell) => (
              <div
                key={cell.title}
                className="group relative overflow-hidden px-7 pt-[30px] pb-8 bg-white transition-colors duration-300 hover:bg-[#fdfbf7]"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 right-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                  style={{
                    background: "linear-gradient(90deg, #8a6127, #d7b372)",
                  }}
                />
                <div className="flex items-baseline gap-[3px]">
                  <CountUp
                    value={cell.value}
                    className="text-[44px] leading-none tracking-[-0.045em] font-extrabold text-[#2e1d12]"
                  />
                  {cell.suffix && (
                    <span className="text-2xl font-extrabold tracking-[-0.03em] text-brand">
                      {cell.suffix}
                    </span>
                  )}
                </div>
                <div className="mt-3.5 text-[14.5px] font-bold tracking-[-0.012em] text-[#3f2917]">
                  {cell.title}
                </div>
                <div className="mt-1.5 text-[13px] leading-[1.6] text-ink-muted">
                  {cell.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- mission/vision */}
      <section className="relative px-5 sm:px-10 pt-[84px] pb-[88px]">
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: lightGrid(0.045),
              backgroundSize: `${CELL}px ${CELL}px`,
              maskImage:
                "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
            }}
          />
          <div
            className="absolute -top-[120px] left-1/2 -translate-x-1/2 w-[960px] h-[480px]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(160,114,47,.13), transparent 68%)",
            }}
          />
        </div>

        <div className="relative max-w-[1240px] mx-auto">
          <Reveal>
            <div className="flex items-end justify-between gap-12 flex-wrap">
              <div>
                <Eyebrow>WHY WE EXIST</Eyebrow>
                <h2 className="mt-3.5 text-[30px] sm:text-[38px] leading-[1.06] tracking-[-0.034em] font-extrabold text-ink">
                  Mission &amp; vision
                </h2>
              </div>
              <p className="max-w-[360px] text-[15px] leading-[1.6] text-ink-muted">
                Every vendor claims to do everything. Buyers are left comparing
                marketing pages instead of capabilities.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <CapCard
              color="#8a6127"
              dark="#7c5522"
              className="px-9 pt-[38px] pb-10"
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
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="12" cy="12" r="1" />
                </svg>
              }
              badge={
                <span className="text-[11px] font-extrabold tracking-[.16em] text-brand">
                  MISSION
                </span>
              }
            >
              <h3 className="relative mt-[26px] text-[24px] sm:text-[27px] leading-[1.12] tracking-[-0.032em] font-extrabold text-[#2e1d12]">
                Make enterprise AI legible
              </h3>
              <p className="relative mt-4 text-[18px] leading-[1.52] tracking-[-0.016em] font-semibold text-[#4a3320]">
                Organise the market the way enterprises actually evaluate it.
              </p>
              <span className="relative my-[22px] block">
                <Rule />
              </span>
              <p className="relative text-[15.5px] leading-[1.8] text-[#6e5a44]">
                We file solutions by use case, by deployment reality, and by the
                integrations that decide whether a pilot ever reaches
                production. Each listing follows the same structure, so two
                solutions can be read side by side without translation.
              </p>
            </CapCard>

            <CapCard
              color="#8a5a3c"
              dark="#6b4229"
              className="px-9 pt-[38px] pb-10"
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
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              }
              badge={
                <span className="text-[11px] font-extrabold tracking-[.16em] text-[#8a5a3c]">
                  VISION
                </span>
              }
            >
              <h3 className="relative mt-[26px] text-[24px] sm:text-[27px] leading-[1.12] tracking-[-0.032em] font-extrabold text-[#2e1d12]">
                A shortlist you can defend
              </h3>
              <p className="relative mt-4 text-[18px] leading-[1.52] tracking-[-0.016em] font-semibold text-[#4a3320]">
                Buying AI should feel like buying infrastructure — evidenced,
                not persuaded.
              </p>
              <span className="relative my-[22px] block">
                <Rule />
              </span>
              <p className="relative text-[15.5px] leading-[1.8] text-[#6e5a44]">
                We want every AI decision to rest on capability, security
                posture, and fit — documented in one place. Vendors reach buyers
                who already know their problem; buyers reach production without
                a procurement detour.
              </p>
            </CapCard>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- process */}
      <section className="relative overflow-hidden bg-white px-5 sm:px-10 pt-20 pb-[88px] border-y border-[#ede6db]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: lightGrid(0.038),
            backgroundSize: `${CELL}px ${CELL}px`,
            maskImage:
              "radial-gradient(110% 100% at 50% 0%, #000 32%, transparent 90%)",
            WebkitMaskImage:
              "radial-gradient(110% 100% at 50% 0%, #000 32%, transparent 90%)",
          }}
        />

        <div className="relative max-w-[1240px] mx-auto">
          <Reveal>
            <div className="flex items-end justify-between gap-12 flex-wrap">
              <div>
                <Eyebrow>HOW WE WORK</Eyebrow>
                <h2 className="mt-3.5 text-[30px] sm:text-[38px] leading-[1.06] tracking-[-0.034em] font-extrabold text-ink">
                  From first search to signed deployment
                </h2>
              </div>
              <p className="max-w-[340px] text-[15px] leading-[1.6] text-ink-muted">
                Three stages, one team throughout.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {processSteps.map((step, index) => (
              <CapCard
                key={step.title}
                color={step.color}
                dark={step.dark}
                className="px-[30px] pt-8 pb-[34px]"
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
                    {step.icon}
                  </svg>
                }
                badge={
                  <span
                    aria-hidden
                    className="w-[34px] h-px opacity-30 transition-[width,opacity] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-[52px] group-hover:opacity-70"
                    style={{ background: step.color }}
                  />
                }
              >
                <div className="relative mt-6 flex items-center gap-[11px]">
                  <span className="text-[11.5px] font-extrabold tracking-[.14em] text-[#7d6a55]">
                    STEP {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 h-px bg-[rgba(89,59,39,.1)]" />
                </div>
                <h3 className="relative mt-3 text-[18.5px] leading-[1.22] tracking-[-0.028em] font-bold text-[#2e1d12]">
                  {step.title}
                </h3>
                <span className="relative mt-4 block">
                  <Rule />
                </span>
                <p className="relative mt-4 text-[15px] leading-[1.74] text-[#6e5a44]">
                  {step.body}
                </p>
              </CapCard>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ mid banner */}
      <section className="relative px-5 sm:px-10 py-[76px]">
        <Reveal>
          <div
            className="relative overflow-hidden max-w-[1240px] mx-auto rounded-[18px] shadow-[0_44px_88px_-44px_rgba(46,29,18,.55)]"
            style={{
              background:
                "linear-gradient(150deg, #241408 0%, #4a2e17 58%, #7d5423 100%)",
            }}
          >
            <div
              aria-hidden
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: darkGrid,
                backgroundSize: "60px 60px",
                maskImage:
                  "radial-gradient(90% 100% at 10% 0%, #000, transparent 74%)",
                WebkitMaskImage:
                  "radial-gradient(90% 100% at 10% 0%, #000, transparent 74%)",
              }}
            />
            <div
              aria-hidden
              className="absolute -top-[160px] -right-10 w-[520px] h-[460px] pointer-events-none animate-glow-drift"
              style={{
                background:
                  "radial-gradient(circle, rgba(201,157,88,.3), transparent 66%)",
              }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-10 lg:gap-14 items-center px-7 sm:px-12 py-12">
              <div>
                <span className="inline-flex items-center gap-2.5 pl-3 pr-[15px] py-[7px] rounded-full bg-white/10 border border-white/[.22]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d9b678] animate-blink" />
                  <span className="text-[11px] font-extrabold tracking-[.14em] text-[#f5ede0]/[.92]">
                    FOR VENDORS
                  </span>
                </span>
                <h2 className="mt-5 text-[26px] sm:text-[34px] leading-[1.1] tracking-[-0.034em] font-extrabold text-white">
                  List your solution where buyers are already looking
                </h2>
                <p className="mt-3.5 max-w-[620px] text-base leading-[1.68] text-[#ede1cc]/[.82]">
                  Publish a structured listing, reach teams with a defined use
                  case, and let our team carry the evaluation with you.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/contact?tab=vendor"
                  className="inline-flex items-center justify-between gap-[18px] px-6 py-4 rounded-[10px] bg-white text-ink text-[14.5px] font-bold whitespace-nowrap transition-[transform,box-shadow] duration-[250ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 hover:shadow-[0_22px_42px_-18px_rgba(0,0,0,.55)]"
                >
                  Become a Vendor
                  <Arrow stroke="#8a6127" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-between gap-[18px] px-6 py-4 rounded-[10px] bg-white/[.08] border border-white/[.24] text-[#f7f0e4]/[.94] text-[14.5px] font-bold whitespace-nowrap backdrop-blur-sm transition-[background,transform] duration-200 hover:bg-white/[.18] hover:-translate-y-0.5"
                >
                  Ask a Question
                  <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---------------------------------------------------------- values */}
      <section
        className="relative overflow-hidden px-5 sm:px-10 py-[84px]"
        style={{
          background: "linear-gradient(155deg, #241408, #4a2e17 62%, #7d5423)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: darkGrid,
            backgroundSize: `${CELL}px ${CELL}px`,
            maskImage:
              "radial-gradient(120% 110% at 15% 0%, #000 45%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(120% 110% at 15% 0%, #000 45%, transparent 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-[180px] right-[6%] w-[600px] h-[480px] animate-glow-drift"
          style={{
            background:
              "radial-gradient(circle, rgba(201,157,88,.24), transparent 66%)",
          }}
        />

        <div className="relative max-w-[1240px] mx-auto">
          <Reveal>
            <div className="max-w-[620px]">
              <Eyebrow light>CORE VALUES</Eyebrow>
              <h2 className="mt-4 text-[30px] sm:text-[38px] leading-[1.08] tracking-[-0.034em] font-extrabold text-white">
                What we stand for
              </h2>
            </div>
          </Reveal>

          <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[.14] border border-white/[.16] rounded-[14px] overflow-hidden">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group px-[26px] pt-[30px] pb-8 bg-white/[.05] transition-colors duration-300 hover:bg-white/[.09]"
              >
                <span className="text-xs font-extrabold tracking-[.12em] text-[#d9b678] transition-colors duration-300 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[17.5px] tracking-[-0.026em] font-bold text-white">
                  {value.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#e8dcc9]/[.72]">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
