import Link from "next/link";
import { ChevronRight, House } from "lucide-react";

export interface Crumb {
  label: string;
  /** Omit on the final crumb, which renders as plain text. */
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center gap-1.5 text-sm text-muted-foreground py-4 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <Link
        href="/"
        className="hover:text-foreground transition-colors flex items-center gap-1"
      >
        <House className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5">
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          {item.href ? (
            <Link
              href={item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-foreground font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

/** Emits the BreadcrumbList JSON-LD the production pages ship for SEO. */
export function BreadcrumbJsonLd({ items }: { items: Crumb[] }) {
  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://vidyaaibank.com",
    },
    ...items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 2,
      name: item.label,
      ...(item.href ? { item: `https://vidyaaibank.com${item.href}` } : {}),
    })),
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement,
        }),
      }}
    />
  );
}
