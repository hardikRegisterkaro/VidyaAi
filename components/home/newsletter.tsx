"use client";

import { Mail } from "lucide-react";
import { useRef, useState } from "react";

import { InteractiveGrid } from "@/components/interactive-grid";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="font-display relative overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(152deg, #241408 0%, #4a2e17 52%, #7d5423 100%)",
      }}
    >
      {/*
        Same cursor-reactive backdrop as the hero. Fewer cells — this band is a
        few hundred px tall rather than a full viewport — and a flatter vignette
        so the grid stays even across a short, wide panel.
      */}
      <InteractiveGrid
        containerRef={sectionRef}
        cellCount={420}
        mask="radial-gradient(100% 150% at 50% 50%, #000 34%, transparent 100%)"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <Mail className="w-9 h-9 mx-auto mb-4 text-brand-light" />
        <h2 className="text-[26px] sm:text-[32px] leading-[1.1] tracking-[-0.03em] font-bold mb-3">
          Stay Ahead in Enterprise AI
        </h2>
        <p className="text-[#eee3d2]/70 mb-8 max-w-lg mx-auto leading-[1.65]">
          Get the latest AI product listings, benchmark updates, and industry
          insights delivered to your inbox.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(event) => {
            event.preventDefault();
            if (email.trim()) setSubmitted(true);
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            aria-label="Email address"
            className="flex-1 px-4 py-3 rounded-[14px] bg-white/[.07] border border-white/[.16] text-white placeholder:text-white/40 outline-hidden focus:border-[rgba(221,193,150,.55)] focus:ring-4 focus:ring-[rgba(199,154,85,.14)] text-sm backdrop-blur-sm transition-[background,border-color,box-shadow] duration-300"
          />
          <Button
            type="submit"
            variant="accent"
            className="h-[46px] py-2 px-6 rounded-[12px] shrink-0 text-[13.5px] font-semibold"
          >
            Subscribe
          </Button>
        </form>

        <p className="text-xs text-white/40 mt-4" role="status">
          {submitted
            ? "Thanks — you're on the list."
            : "No spam. Unsubscribe anytime."}
        </p>
      </div>
    </section>
  );
}
