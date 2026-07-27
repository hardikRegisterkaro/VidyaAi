import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * Muted band under the breadcrumb on every catalog page: title, a count pill,
 * a lede, and an optional meta row (vendor / certified counts on AI Agents).
 */
export function PageHero({
  title,
  count,
  description,
  meta,
}: {
  title: string;
  count: string;
  description: string;
  meta?: React.ReactNode;
}) {
  return (
    <div className="bg-muted/40 border-b px-4 sm:px-6 lg:px-8 pb-10 pt-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
            {title}
          </h1>
          <Badge variant="secondary" className="text-xs font-semibold">
            {count}
          </Badge>
        </div>
        <p
          className={cn(
            "text-muted-foreground max-w-2xl",
            meta ? "mb-4" : undefined,
          )}
        >
          {description}
        </p>
        {meta && <div className="flex flex-wrap gap-4 text-sm">{meta}</div>}
      </div>
    </div>
  );
}
