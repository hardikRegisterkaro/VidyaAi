"use client";

function Arrow({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {direction === "prev" ? (
        <>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </>
      ) : (
        <>
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </>
      )}
    </svg>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const button =
    "grid place-items-center w-10 h-10 border border-[#dde5f0] bg-white text-[#12305e] transition-all duration-200 enabled:hover:bg-[#f1f5fd] enabled:hover:border-[#b9cdf3] disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <div className="mt-10 flex items-center justify-center gap-4">
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={button}
      >
        <Arrow direction="prev" />
      </button>
      <span className="text-[12.5px] font-semibold text-[#7a8ba5]">
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={button}
      >
        <Arrow direction="next" />
      </button>
    </div>
  );
}
