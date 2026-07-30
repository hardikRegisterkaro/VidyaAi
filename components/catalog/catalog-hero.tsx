import Link from "next/link";

import { CELL } from "@/components/interactive-grid";

const GRID_LINES =
  "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)";

const HERO_MASK =
  "radial-gradient(140% 120% at 30% 0%, #000 40%, transparent 100%)";

/** Navy banner that opens every catalog page: crumb, title, count pill, lede. */
export function CatalogHero({
  title,
  countLabel,
  description,
  meta,
}: {
  title: string;
  countLabel: string;
  description: string;
  /** Optional stat row rendered under the lede. */
  meta?: React.ReactNode;
}) {
  return (
    <header
      className="relative overflow-hidden px-5 sm:px-10 pt-16"
      style={{
        background:
          "linear-gradient(152deg, #241408 0%, #4a2e17 52%, #7d5423 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: GRID_LINES,
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage: HERO_MASK,
          WebkitMaskImage: HERO_MASK,
        }}
      />
      <div
        aria-hidden
        className="absolute -top-[200px] right-[6%] w-[640px] h-[520px] animate-glow-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(199,154,85,.22), transparent 66%)",
        }}
      />

      <div className="relative max-w-[1240px] mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 animate-rise-in"
        >
          <Link
            href="/"
            className="text-[12.5px] font-semibold text-[#dfd0bb]/[.66] hover:text-white transition-colors"
          >
            Home
          </Link>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(223,208,187,.45)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
          <span className="text-[12.5px] font-semibold text-[#f5ede0]/[.92]">
            {title}
          </span>
        </nav>

        <div
          className="mt-5 flex items-center gap-4 flex-wrap animate-rise-in"
          style={{ animationDelay: "0.08s" }}
        >
          <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] leading-none tracking-[-0.035em] font-bold text-white">
            {title}
          </h1>
          <span className="px-3.5 py-[7px] rounded-full bg-white/10 border border-white/20 text-[12.5px] font-bold text-[#e0c48e]">
            {countLabel}
          </span>
        </div>

        <p
          className="mt-4 max-w-[620px] text-base leading-[1.6] text-[#f3ebdd]/[.78] animate-rise-in"
          style={{ animationDelay: "0.16s" }}
        >
          {description}
        </p>

        <div
          className="mt-[26px] flex items-center gap-[26px] flex-wrap pb-[34px] animate-rise-in"
          style={{ animationDelay: "0.24s" }}
        >
          {meta}
        </div>
      </div>
    </header>
  );
}

/** One stat in the hero meta row. */
export function HeroStat({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#d4af6a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {icon}
      </svg>
      <span className="text-[13px] font-semibold text-[#eadfcd]/[.82]">
        {children}
      </span>
    </div>
  );
}
