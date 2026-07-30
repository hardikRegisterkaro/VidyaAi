import Link from "next/link";
import type { ReactNode } from "react";

import { ShareLink } from "@/components/detail/share-link";
import { CELL } from "@/components/interactive-grid";

const darkGrid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

export interface HeroCrumb {
  label: string;
  href?: string;
}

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

/** Navy banner shared by every detail page: back rail, identity, lede, actions. */
export function DetailHero({
  backHref,
  backLabel,
  crumbs,
  tile,
  title,
  pills,
  lede,
  actions,
}: {
  backHref: string;
  backLabel: string;
  crumbs: HeroCrumb[];
  /** Two-letter mark shown in the glass tile. */
  tile: string;
  title: ReactNode;
  pills?: ReactNode;
  lede: string;
  actions?: ReactNode;
}) {
  return (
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
              href={backHref}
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
              {backLabel}
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="hidden md:flex items-center gap-2 flex-wrap"
            >
              <Link
                href="/"
                className="text-[12.5px] font-semibold text-[#dfd0bb]/60 hover:text-white transition-colors"
              >
                Home
              </Link>
              {crumbs.map((crumb) => (
                <span key={crumb.label} className="flex items-center gap-2">
                  <Chevron />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="text-[12.5px] font-semibold text-[#dfd0bb]/60 hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[12.5px] font-bold text-white">
                      {crumb.label}
                    </span>
                  )}
                </span>
              ))}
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
                {tile}
              </span>
            </span>

            <div className="min-w-0">
              <h1 className="text-[30px] sm:text-[40px] lg:text-[48px] leading-[1.02] tracking-[-0.044em] font-bold text-white break-words">
                {title}
              </h1>
              {pills && (
                <div className="mt-4 flex items-center gap-2 flex-wrap">
                  {pills}
                </div>
              )}
            </div>
          </div>

          <p className="mt-8 max-w-[830px] text-[18px] sm:text-[21px] leading-[1.45] tracking-[-0.02em] font-semibold text-[#f7f0e4]/95">
            {lede}
          </p>

          {actions && (
            <div className="mt-7 flex items-center gap-3 flex-wrap">
              {actions}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** Glass chip used for category, licence, and type labels in the hero. */
export function HeroPill({
  children,
  dot,
}: {
  children: ReactNode;
  dot?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 pl-3 pr-[15px] py-[7px] rounded-full bg-white/[.09] border border-white/20 backdrop-blur-sm">
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-[#d9b678] animate-blink" />
      )}
      <span className="text-xs font-bold tracking-[.06em] text-[#f5ede0]/[.92]">
        {children}
      </span>
    </span>
  );
}
