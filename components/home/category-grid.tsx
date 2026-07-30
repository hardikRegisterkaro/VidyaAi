"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { Reveal } from "@/components/reveal";
import { tiltHandlers } from "@/components/tilt";
import type { Stats } from "@/lib/types";

interface Category {
  href: string;
  title: string;
  description: string;
  meta: string;
  rank: string;
  /** Accent for the top bar, icon tile, rank digits, and arrow chip on hover. */
  color: string;
  /** Resting tint behind the icon tile. */
  tint: string;
  icon: ReactNode;
}

function buildCategories(stats: Stats): Category[] {
  return [
    {
      href: "/ai-agents",
      title: "AI Agents",
      description:
        "Autonomous agents that execute complex workflows across finance, HR, healthcare, legal, and more.",
      meta: `${stats.totalUseCases} Use Cases · ${stats.totalVendorSolutions} Vendors`,
      rank: "01",
      color: "#8a6127",
      tint: "#f6ebd8",
      icon: (
        <>
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v4" />
          <path d="M8 16h.01" />
          <path d="M16 16h.01" />
        </>
      ),
    },
    {
      href: "/large-language-models",
      title: "Large Language Models",
      description:
        "Frontier foundation models for reasoning, code generation, and content at enterprise scale.",
      meta: `${stats.totalLlms} Models · Open Source & Proprietary`,
      rank: "02",
      color: "#8a5a3c",
      tint: "#f3e7dc",
      icon: (
        <>
          <path d="m12 2 10 5-10 5L2 7z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 17 10 5 10-5" />
        </>
      ),
    },
    {
      href: "/small-language-models",
      title: "Small Language Models",
      description:
        "Efficient, edge-deployable models for high-volume, low-latency, and on-premise AI applications.",
      meta: `${stats.totalSlms} Models · Open Source & Proprietary`,
      rank: "03",
      color: "#6e7a46",
      tint: "#eef0e0",
      icon: (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 2v2" />
          <path d="M15 2v2" />
          <path d="M9 20v2" />
          <path d="M15 20v2" />
          <path d="M2 9h2" />
          <path d="M2 15h2" />
          <path d="M20 9h2" />
          <path d="M20 15h2" />
        </>
      ),
    },
    {
      href: "/ai-platforms",
      title: "AI Platforms",
      description:
        "End-to-end MLOps platforms for training, fine-tuning, deploying, and monitoring AI at scale.",
      meta: `${stats.totalAiPlatforms} Platforms`,
      rank: "04",
      color: "#b5772b",
      tint: "#faeedc",
      icon: (
        <>
          <rect x="2" y="3" width="20" height="8" rx="2" />
          <rect x="2" y="13" width="20" height="8" rx="2" />
          <path d="M6 7h.01" />
          <path d="M6 17h.01" />
        </>
      ),
    },
  ];
}

export function CategoryGrid({ stats }: { stats: Stats }) {
  const categories = buildCategories(stats);

  return (
    <section
      id="categories"
      className="font-display bg-white px-5 sm:px-10 pt-[84px] pb-[88px] border-b border-[#ede6db] scroll-mt-16"
    >
      <div className="max-w-[1240px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-12">
          <Reveal>
            <div className="text-[11px] font-extrabold tracking-[.16em] text-brand">
              BROWSE
            </div>
            <h2 className="mt-3 text-[32px] sm:text-[40px] leading-[1.1] tracking-[-0.03em] font-extrabold text-ink">
              Explore by Category
            </h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="max-w-[400px] text-[15px] leading-[1.6] text-ink-muted">
              Browse our curated catalog of enterprise-grade AI solutions,
              vetted and benchmarked for production use.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              {...tiltHandlers<HTMLAnchorElement>()}
              style={
                {
                  "--cc": category.color,
                  "--cc-tint": category.tint,
                } as CSSProperties
              }
              className="group relative overflow-hidden flex flex-col min-h-[296px] p-[26px] bg-white border border-[#e8e0d5] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-[#d5bf9b] hover:shadow-[0_28px_54px_-26px_rgba(52,33,20,.34)] hover:z-[2]"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--cc)] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
              />

              <div className="flex items-start justify-between gap-3">
                <div className="grid place-items-center w-[50px] h-[50px] bg-[var(--cc-tint)] text-[var(--cc)] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:text-white">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {category.icon}
                  </svg>
                </div>
                <span
                  aria-hidden
                  className="text-[46px] leading-[.9] font-extrabold tracking-[-0.05em] text-[#f0e9de] transition-[color,opacity] duration-300 group-hover:text-[var(--cc)] group-hover:opacity-[.24]"
                >
                  {category.rank}
                </span>
              </div>

              <h3 className="mt-[22px] text-[19px] font-bold tracking-[-0.02em] text-ink">
                {category.title}
              </h3>
              <p className="mt-2.5 pb-4 text-[13.5px] leading-[1.62] text-ink-muted">
                {category.description}
              </p>

              <div className="mt-auto pt-[18px] flex items-center justify-between gap-3 border-t border-hairline-soft">
                <span className="text-[11.5px] font-bold tracking-[.02em] text-ink-soft">
                  {category.meta}
                </span>
                <span className="grid place-items-center shrink-0 w-[34px] h-[34px] bg-white text-brand border border-[#e3d9cb] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:border-[var(--cc)] group-hover:text-white">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-300 group-hover:translate-x-[3px]"
                    aria-hidden
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
