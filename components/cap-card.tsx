import type { ReactNode } from "react";

/**
 * White card with a gradient tile, colour wash, and a top bar that wipes in on
 * hover. Shared by the About page (mission/vision, process) and the vendor
 * solution page (key capabilities).
 */
export function CapCard({
  color,
  dark,
  tile,
  badge,
  children,
  className,
}: {
  color: string;
  dark: string;
  tile: ReactNode;
  /** Right-hand slot: a label, or the thin accent rule. */
  badge?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl flex flex-col bg-white border border-[rgba(89,59,39,.09)] shadow-[0_22px_46px_-32px_rgba(46,29,18,.3)] transition-[transform,box-shadow,border-color] duration-[380ms] ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1.5 hover:border-[rgba(89,59,39,.16)] hover:shadow-[0_36px_70px_-34px_rgba(46,29,18,.42)] ${className ?? ""}`}
    >
      <span
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-55 transition-opacity duration-[400ms] group-hover:opacity-100"
        style={{
          background: `radial-gradient(120% 90% at 100% 0%, ${color}1a, transparent 62%)`,
        }}
      />
      <span
        aria-hidden
        className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
        style={{ background: `linear-gradient(90deg, ${color}, ${dark})` }}
      />

      <div className="relative flex items-center justify-between gap-4">
        <div
          className="grid place-items-center w-[50px] h-[50px] rounded-[14px] transition-transform duration-[380ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105"
          style={{
            background: `linear-gradient(150deg, ${color}, ${dark})`,
            boxShadow: `0 14px 26px -12px ${color}, inset 0 1px 0 rgba(255,255,255,.4)`,
          }}
        >
          {tile}
        </div>
        {badge}
      </div>

      {children}
    </div>
  );
}

/** Hairline that fades out to the right, used inside CapCard bodies. */
export const CapRule = () => (
  <span
    aria-hidden
    className="relative block h-px"
    style={{
      background:
        "linear-gradient(90deg, rgba(89,59,39,.14), rgba(89,59,39,0))",
    }}
  />
);

/** Thin accent rule that widens on card hover. */
export const CapTint = ({ color }: { color: string }) => (
  <span
    aria-hidden
    className="w-[34px] h-px opacity-30 transition-[width,opacity] duration-[400ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:w-[52px] group-hover:opacity-70"
    style={{ background: color }}
  />
);

/** Rotating accent palette for lists whose length is not known ahead of time. */
export const capAccents = [
  { color: "#8a6127", dark: "#7c5522" },
  { color: "#6e7a46", dark: "#566034" },
  { color: "#8a5a3c", dark: "#6b4229" },
];
