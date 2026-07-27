"use client";

import { Badge } from "@/components/ui/badge";
import type { LicenseCounts, LicenseType } from "@/lib/types";

const tabs: { value: LicenseType; label: string; key: keyof LicenseCounts }[] = [
  { value: "open-source", label: "Open Source", key: "openSource" },
  { value: "proprietary", label: "Proprietary", key: "proprietary" },
];

export function LicenseTabs({
  value,
  counts,
  onChange,
}: {
  value: LicenseType;
  counts: LicenseCounts;
  onChange: (value: LicenseType) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="License type"
      className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground mb-6"
    >
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={value === tab.value}
          data-state={value === tab.value ? "active" : "inactive"}
          onClick={() => onChange(tab.value)}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-xs px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
        >
          {tab.label}
          <Badge variant="outline" className="ml-2 text-[10px] px-1.5 py-0">
            {counts[tab.key]}
          </Badge>
        </button>
      ))}
    </div>
  );
}
