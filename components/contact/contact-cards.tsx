import type { CSSProperties, ReactNode } from "react";

interface ContactCard {
  label: string;
  value: ReactNode;
  href: string;
  color: string;
  tint: string;
  icon: ReactNode;
}

/**
 * Four contact routes, overlapping the navy header. Same hover language as the
 * catalog cards — accent bar, tile fill, rank tint, arrow chip.
 */
export function ContactCards({
  email,
  phone,
  address,
}: {
  email: string;
  phone: string;
  address: string;
}) {
  const cards: ContactCard[] = [
    {
      label: "EMAIL US",
      value: email,
      href: `mailto:${email}`,
      color: "#2f6bf6",
      tint: "#eaf1ff",
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-10 5L2 7" />
        </>
      ),
    },
    {
      label: "CALL US",
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
      color: "#189a5b",
      tint: "#e7f6ee",
      icon: (
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      ),
    },
    {
      label: "ADDRESS",
      value: address,
      href: `https://maps.google.com/?q=${encodeURIComponent(address)}`,
      color: "#e3760f",
      tint: "#fdefe3",
      icon: (
        <>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      ),
    },
    {
      label: "BOOK A MEETING",
      value: "Schedule a call",
      href: "#form",
      color: "#7c5cf0",
      tint: "#f0ecfd",
      icon: (
        <>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 10h18" />
        </>
      ),
    },
  ];

  return (
    <section className="px-5 sm:px-10">
      <div className="max-w-[1240px] mx-auto -mt-[58px] relative z-[5] grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[18px]">
        {cards.map((card, index) => (
          <a
            key={card.label}
            href={card.href}
            style={
              { "--cc": card.color, "--cc-tint": card.tint } as CSSProperties
            }
            className="group relative overflow-hidden flex flex-col min-h-[168px] p-[22px] bg-white border border-[#e4e9f2] shadow-[0_18px_40px_-24px_rgba(8,30,70,.35)] transition-[border-color,box-shadow,transform] duration-300 hover:border-[#c3d4f5] hover:-translate-y-1"
          >
            <span
              aria-hidden
              className="absolute top-0 left-0 right-0 h-[3px] bg-[var(--cc)] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
            />
            <div className="flex items-start justify-between gap-3">
              <span className="grid place-items-center shrink-0 w-[46px] h-[46px] bg-[var(--cc-tint)] text-[var(--cc)] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:text-white">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {card.icon}
                </svg>
              </span>
              <span className="text-[38px] leading-[.9] font-extrabold tracking-[-0.05em] text-[#edf1f8] transition-[color,opacity] duration-300 group-hover:text-[var(--cc)] group-hover:opacity-[.24]">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-5 text-[11px] font-extrabold tracking-[.12em] text-[#7a8ba5]">
              {card.label}
            </div>
            <div className="mt-[7px] pb-3.5 text-[13.5px] font-bold leading-[1.45] text-ink break-words">
              {card.value}
            </div>

            <div className="mt-auto pt-3.5 flex items-center justify-end border-t border-hairline-soft">
              <span className="grid place-items-center shrink-0 w-8 h-8 bg-white text-brand border border-[#dde5f0] transition-colors duration-300 group-hover:bg-[var(--cc)] group-hover:border-[var(--cc)] group-hover:text-white">
                <svg
                  width="15"
                  height="15"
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
          </a>
        ))}
      </div>
    </section>
  );
}
