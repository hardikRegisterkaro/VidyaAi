import Link from "next/link";

import { CELL } from "@/components/interactive-grid";

const darkGrid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

const categories = [
  {
    href: "/ai-agents",
    label: "AI Agents",
    body: "Autonomous agents for enterprise workflows",
    color: "#2f6bf6",
  },
  {
    href: "/large-language-models",
    label: "Large Language Models",
    body: "Frontier foundation models",
    color: "#7c5cf0",
  },
  {
    href: "/small-language-models",
    label: "Small Language Models",
    body: "Efficient, edge-deployable models",
    color: "#189a5b",
  },
  {
    href: "/ai-platforms",
    label: "AI Platforms",
    body: "End-to-end MLOps platforms",
    color: "#e3760f",
  },
];

export default function NotFound() {
  return (
    <div
      className="font-display relative overflow-hidden px-5 sm:px-10 py-24 min-h-[calc(100vh-3.5rem)] flex items-center"
      style={{
        background:
          "linear-gradient(158deg, #061a40 0%, #0b2a60 46%, #114884 78%, #16589b 100%)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: darkGrid,
          backgroundSize: `${CELL}px ${CELL}px`,
          maskImage:
            "radial-gradient(140% 130% at 50% 0%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(140% 130% at 50% 0%, #000 40%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute -top-[200px] right-[6%] w-[640px] h-[520px] animate-glow-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(83,150,255,.24), transparent 66%)",
        }}
      />

      <div className="relative max-w-[1240px] mx-auto w-full">
        <div className="max-w-[680px] animate-rise-in">
          <span className="inline-flex items-center gap-2.5 pl-3 pr-[15px] py-[7px] rounded-full bg-white/[.09] border border-white/20 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7fb2ff] animate-blink" />
            <span className="text-[11.5px] font-extrabold tracking-[.14em] text-[#e2eefe]/[.92]">
              ERROR 404
            </span>
          </span>

          <h1 className="mt-6 text-[42px] sm:text-[58px] lg:text-[68px] leading-[.98] tracking-[-0.045em] font-bold text-white">
            This page took a{" "}
            <span
              style={{
                background: "linear-gradient(96deg, #ffffff, #a9cdff)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              wrong turn
            </span>
          </h1>

          <p className="mt-6 max-w-[560px] text-[17px] leading-[1.62] text-[#d6e7ff]/[.84]">
            The page you were looking for doesn&apos;t exist or has moved. Head
            back home, or pick up the trail from one of the categories below.
          </p>

          <div className="mt-9 flex items-center gap-3 flex-wrap">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-[10px] bg-brand text-white text-[14.5px] font-bold shadow-[0_20px_40px_-16px_rgba(47,107,246,.85)] transition-[background,transform] duration-200 hover:bg-[#5b9bff] hover:-translate-y-0.5"
            >
              Back to Home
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
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-[15px] rounded-[10px] bg-white/[.08] border border-white/[.22] text-[14.5px] font-bold text-[#e9f2ff]/[.94] backdrop-blur-sm transition-[background,transform] duration-200 hover:bg-white/[.18] hover:-translate-y-0.5"
            >
              Contact Support
            </Link>
          </div>
        </div>

        <div
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[.14] border border-white/[.16] rounded-[14px] overflow-hidden animate-rise-in"
          style={{ animationDelay: "0.15s" }}
        >
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="group relative overflow-hidden px-[26px] pt-[26px] pb-7 bg-white/[.05] transition-colors duration-300 hover:bg-white/[.1]"
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 right-0 h-0.5 origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                style={{ background: category.color }}
              />
              <div className="text-[15.5px] font-bold tracking-[-0.02em] text-white">
                {category.label}
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#cee1fc]/[.72]">
                {category.body}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[12px] font-bold text-[#7fb2ff]">
                Browse
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
