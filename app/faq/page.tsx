import type { Metadata } from "next";
import { ChevronDown, CircleHelp } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbJsonLd,
} from "@/components/catalog/breadcrumb";
import { getFaqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ | VIDYA AI BANK",
  description: "Everything you need to know about VIDYA AI BANK.",
};

const crumbs = [{ label: "FAQ" }];

export default function FaqPage() {
  const faqs = getFaqs();

  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      {/* FAQPage structured data, as shipped in production. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer.replace(/<[^>]+>/g, ""),
              },
            })),
          }),
        }}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <CircleHelp className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Everything you need to know about VIDYA AI BANK
            </p>
          </div>
        </div>

        {/* Native disclosure widgets: same look as the Radix accordion, no JS. */}
        <div className="space-y-2">
          {faqs.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-lg border bg-card px-5"
            >
              <summary className="flex flex-1 items-center justify-between py-4 transition-all text-left text-foreground font-medium text-sm cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div
                className="overflow-hidden text-sm text-muted-foreground pb-4 [&_p]:mb-2 [&_p:last-child]:mb-0 [&_strong]:text-foreground"
                dangerouslySetInnerHTML={{ __html: faq.answer }}
              />
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
