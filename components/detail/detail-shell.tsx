import Link from "next/link";
import { ArrowLeft, CalendarDays, GraduationCap, Wrench } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbJsonLd,
  type Crumb,
} from "@/components/catalog/breadcrumb";
import { ShareBar } from "@/components/detail/share-bar";

/** The three enquiry shortcuts that close out every detail page. */
const enquiries = [
  {
    type: "demo",
    Icon: CalendarDays,
    title: "Request In-Person Demo",
    subtitle: "See it live with our solutions team",
  },
  {
    type: "installation",
    Icon: Wrench,
    title: "Installation & Maintenance",
    subtitle: "Expert deployment and ongoing support",
  },
  {
    type: "training",
    Icon: GraduationCap,
    title: "Request Training",
    subtitle: "Custom training programs for your team",
  },
];

export function GetStarted({ context }: { context: string }) {
  return (
    <div className="border-t bg-muted/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h3 className="text-lg font-semibold text-foreground mb-6 text-center">
          Ready to get started?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {enquiries.map(({ type, Icon, title, subtitle }) => (
            <Link
              key={type}
              href={`/contact?type=${type}&context=${encodeURIComponent(context)}`}
            >
              <div className="flex flex-col items-center text-center p-5 rounded-lg border bg-card hover:border-primary/40 hover:shadow-md transition-all group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-semibold text-sm text-foreground mb-1">
                  {title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {subtitle}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Layout shared by model, platform, and vendor-solution pages: a navy strip the
 * detail card overlaps, a pill back-link, the share cluster, and the CTA band.
 */
export function DetailShell({
  crumbs,
  backHref,
  backLabel,
  shareTitle,
  sharePath,
  context,
  children,
}: {
  crumbs: Crumb[];
  backHref: string;
  backLabel: string;
  shareTitle: string;
  sharePath: string;
  context: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={crumbs} />
      <Breadcrumb items={crumbs} />

      <div className="hero-gradient h-32 -mb-20" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="flex items-center justify-between mb-6">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors bg-primary/20 backdrop-blur-xs rounded-full px-4 py-2"
          >
            <ArrowLeft className="w-4 h-4" />
            {backLabel}
          </Link>
          <ShareBar title={shareTitle} path={sharePath} />
        </div>

        <div className="flex flex-col md:flex-row md:items-start gap-6 mb-10">
          <div className="flex-1 rounded-xl border bg-card shadow-xs overflow-hidden">
            <div className="p-6">{children}</div>
          </div>
        </div>
      </div>

      <GetStarted context={context} />
    </div>
  );
}
