import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactCards } from "@/components/contact/contact-cards";
import { ContactForm } from "@/components/contact/contact-form";
import { CELL } from "@/components/interactive-grid";
import { getContactConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | VIDYA AI BANK",
  description:
    "Whether you need a demo, installation support, or training — our team is ready to help you deploy enterprise AI.",
};

const GRID_LINES =
  "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)";

const HERO_MASK =
  "radial-gradient(140% 120% at 50% 0%, #000 40%, transparent 100%)";

/**
 * `/contact` and `/contact?tab=vendor` are one page in the design — a tab
 * switch swaps the headline, form fields, and sidebar.
 */
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const isVendor = tab === "vendor";
  const config = getContactConfig();

  return (
    <div className="font-display bg-canvas">
      <header
        className="relative overflow-hidden px-5 sm:px-10 pt-24 pb-[108px]"
        style={{
          background:
            "linear-gradient(152deg, #08204d 0%, #0d2f6b 58%, #14508f 100%)",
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
          className="absolute -top-[200px] right-[10%] w-[640px] h-[520px] animate-glow-drift"
          style={{
            background:
              "radial-gradient(circle, rgba(83,150,255,.22), transparent 66%)",
          }}
        />
        <div className="relative max-w-[1240px] mx-auto text-center">
          <h1 className="text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.035em] font-bold text-white animate-rise-in">
            {isVendor ? config.vendor.title : config.support.heading}
          </h1>
          <p
            className="mt-4 mx-auto max-w-[620px] text-[16.5px] leading-[1.6] text-[#e2ecfc]/[.78] animate-rise-in"
            style={{ animationDelay: "0.1s" }}
          >
            {isVendor ? config.vendor.subtitle : config.support.subheading}
          </p>
        </div>
      </header>

      <ContactCards
        email={config.support.email}
        phone={config.support.phone}
        address={config.support.address}
      />

      <Suspense fallback={null}>
        <ContactForm config={config} />
      </Suspense>
    </div>
  );
}
