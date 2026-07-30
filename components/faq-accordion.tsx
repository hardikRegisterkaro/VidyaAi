"use client";

import { useState } from "react";

import { CELL } from "@/components/interactive-grid";
import type { FaqItem } from "@/lib/types";

const lightGrid =
  "linear-gradient(rgba(89,59,39,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(89,59,39,.045) 1px, transparent 1px)";

/** Strips the CMS wrapper so answers render as plain paragraphs. */
function toParagraphs(html: string): string[] {
  return html
    .split(/<\/p>|<br\s*\/?>/i)
    .map((chunk) =>
      chunk
        .replace(/<[^>]+>/g, "")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/&#39;|&rsquo;/g, "'")
        .trim(),
    )
    .filter(Boolean);
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  // First answer starts open so the page never reads as a wall of headings.
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="relative overflow-hidden px-5 sm:px-10 pt-[70px] pb-[92px]">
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

      <div className="relative max-w-[900px] mx-auto flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = open === faq.id;
          return (
            <div
              key={faq.id}
              className={`group relative overflow-hidden rounded-2xl bg-white border transition-[border-color,box-shadow] duration-300 ${
                isOpen
                  ? "border-[#d5bf9b] shadow-[0_28px_54px_-30px_rgba(52,33,20,.32)]"
                  : "border-[rgba(89,59,39,.09)] shadow-[0_22px_46px_-36px_rgba(46,29,18,.3)] hover:border-[#d5bf9b]"
              }`}
            >
              <span
                aria-hidden
                className={`absolute top-0 left-0 right-0 h-[3px] origin-left transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "scale-x-100" : "scale-x-0"}`}
                style={{
                  background: "linear-gradient(90deg, #8a6127, #7c5522)",
                }}
              />

              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : faq.id)}
                  className="w-full flex items-start justify-between gap-5 px-7 py-6 text-left cursor-pointer"
                >
                  <span className="flex items-start gap-4 min-w-0">
                    <span className="text-[11.5px] font-extrabold tracking-[.14em] text-[#7d6a55] pt-1 shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[17px] sm:text-[19px] font-bold tracking-[-0.022em] text-ink">
                      {faq.question}
                    </span>
                  </span>
                  <span
                    className={`grid place-items-center shrink-0 w-8 h-8 rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "bg-brand border-brand text-white rotate-180"
                        : "bg-white border-[#e3d9cb] text-brand"
                    }`}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
              </h3>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="px-7 pb-7 pl-[68px] flex flex-col gap-3">
                    {toParagraphs(faq.answer).map((text, i) => (
                      <p
                        key={i}
                        className="text-[15px] leading-[1.75] text-[#6e5a44]"
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
