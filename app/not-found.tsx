"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Bot, Brain, Building2, Cpu, House } from "lucide-react";
import { useSyncExternalStore } from "react";

import { buttonClasses } from "@/components/ui/button";

/** No-op subscribe: the path never changes for a given 404 render. */
const noopSubscribe = () => () => {};

const categories = [
  {
    href: "/ai-agents",
    title: "AI Agents",
    description: "Autonomous agents for enterprise workflows",
    Icon: Bot,
  },
  {
    href: "/large-language-models",
    title: "Large Language Models",
    description: "Frontier foundation models",
    Icon: Brain,
  },
  {
    href: "/small-language-models",
    title: "Small Language Models",
    description: "Efficient edge-deployable models",
    Icon: Cpu,
  },
  {
    href: "/ai-platforms",
    title: "AI Platforms",
    description: "End-to-end MLOps platforms",
    Icon: Building2,
  },
];

export default function NotFound() {
  // Echo the requested path back, as production does. The 404 shell is
  // prerendered at build time when the real path isn't known, so the server
  // snapshot is empty and the path fills in on hydration — no text mismatch.
  const pathname = usePathname();
  const requestedPath = useSyncExternalStore(
    noopSubscribe,
    () => pathname,
    () => "",
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-8xl sm:text-9xl font-black tracking-tight text-primary/10 select-none leading-none">
          404
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mt-4 mb-2">
          Page not found
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-10">
          The page{" "}
          <span className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">
            {requestedPath}
          </span>{" "}
          doesn&apos;t exist or has been moved.
        </p>

        <div className="text-left">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4 text-center">
            Popular Categories
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categories.map(({ href, title, description, Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-4 rounded-xl border bg-card p-4 hover:border-primary/30 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <Link href="/" className={buttonClasses({ className: "gap-2" })}>
            <House className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
