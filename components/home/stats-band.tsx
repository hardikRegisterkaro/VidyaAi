import { getStats } from "@/lib/data";

export function StatsBand() {
  const stats = getStats();

  const cells = [
    { value: `${stats.totalAiProducts}+`, label: "AI Products" },
    { value: `${stats.totalCategories}`, label: "Categories" },
    { value: `${stats.totalVendorSolutions}+`, label: "Vendors" },
    { value: "100%", label: "Enterprise-Ready" },
  ];

  return (
    <section className="border-b bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {cells.map(({ value, label }) => (
            <div key={label}>
              <div className="text-3xl font-bold text-primary">{value}</div>
              <div className="text-sm text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
