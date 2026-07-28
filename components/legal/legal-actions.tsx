"use client";

import { useEffect, useRef, useState } from "react";

/** Copy-link and print controls that sit in the legal page's hero rail. */
export function LegalActions() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard needs HTTPS and permission; fail quietly rather than lie.
      setCopied(false);
    }
  };

  const button =
    "inline-flex items-center gap-2 px-[15px] py-2.5 border-0 bg-white/[.07] text-xs font-bold text-[#e2eefe]/[.88] cursor-pointer transition-colors duration-[220ms] hover:bg-white/[.18]";

  return (
    <div className="flex items-center gap-px bg-white/[.14] border border-white/[.18] rounded-[10px] overflow-hidden backdrop-blur-sm">
      <button type="button" onClick={copy} className={button}>
        {copied ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7fe0a8"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
        {copied ? "Link copied" : "Copy link"}
      </button>

      <button type="button" onClick={() => window.print()} className={button}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M6 9V2h12v7" />
          <rect x="6" y="14" width="12" height="8" />
          <path d="M6 18H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2" />
        </svg>
        Print
      </button>
    </div>
  );
}
