"use client";

import { useEffect, useState } from "react";

/** Sticky contents rail that highlights whichever section is in view. */
export function LegalToc({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // The topmost intersecting section wins, so scrolling up feels right.
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block sticky top-24 rounded-2xl bg-white/95 border border-[rgba(89,59,39,.1)] shadow-[0_28px_56px_-38px_rgba(46,29,18,.4)] backdrop-blur-md overflow-hidden">
      <div className="px-[22px] py-[18px] border-b border-hairline-soft">
        <span className="inline-flex items-center gap-2.5">
          <span className="w-[7px] h-[7px] rounded-full bg-brand animate-blink" />
          <span className="text-[11px] font-extrabold tracking-[.14em] text-[#3f2917]">
            ON THIS PAGE
          </span>
        </span>
      </div>

      <nav className="flex flex-col py-2.5 pb-3.5">
        {items.map((item, index) => {
          const on = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={on ? "true" : undefined}
              className={`flex gap-2.5 px-[22px] py-[9px] border-l-2 text-[13.5px] font-semibold transition-[color,border-color,background] duration-200 ${
                on
                  ? "border-brand bg-[#fbf6ee] text-brand-strong"
                  : "border-transparent text-ink-muted hover:bg-[#fbf6ee] hover:text-brand-strong"
              }`}
            >
              <span className={on ? "text-brand" : "text-[#bcac94]"}>
                {String(index + 1).padStart(2, "0")}
              </span>
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
