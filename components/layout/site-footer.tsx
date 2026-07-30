import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Brain,
  Building2,
  Cpu,
  Mail,
  MapPin,
} from "lucide-react";

import { buttonClasses } from "@/components/ui/button";
import { getContactConfig } from "@/lib/data";

const exploreLinks = [
  { href: "/ai-agents", label: "AI Agents", Icon: Bot },
  {
    href: "/large-language-models",
    label: "Large Language Models",
    Icon: Brain,
  },
  { href: "/small-language-models", label: "Small Language Models", Icon: Cpu },
  { href: "/ai-platforms", label: "AI Platforms", Icon: Building2 },
];

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
];

export function SiteFooter() {
  // Single source of truth — the contact page renders the same values.
  const { email, address } = getContactConfig().support;

  return (
    <footer className="bg-white text-ink border-t border-border mt-auto">
      {/* Conversion band, pinned above the footer on every route. */}
      <div className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg">
              Ready to deploy enterprise AI?
            </h3>
            <p className="text-ink-muted text-sm">
              Get a personalized demo from our solutions team.
            </p>
          </div>
          <Link
            href="/contact"
            className={buttonClasses({ variant: "accent", className: "gap-2" })}
          >
            Get in Touch
            <ArrowRight />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-block mb-4"
              aria-label="Go to home"
            >
              <Image
                src="/logo.png"
                alt="DSHI VIDYAAI"
                width={327}
                height={432}
                className="h-[132px] w-auto"
              />
            </Link>
            <p className="text-ink-muted text-sm leading-relaxed max-w-xs">
              The enterprise marketplace for AI products — discover, evaluate,
              and deploy AI Agents, LLMs, SLMs, and AI Platforms.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-ink-muted mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {exploreLinks.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-ink-muted hover:text-brand transition-colors group text-left"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-ink-muted mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-ink-muted hover:text-brand transition-colors text-left"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold text-xs uppercase tracking-widest text-ink-muted mb-4">
              Contact
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-brand transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="break-all">{email}</span>
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-start gap-2 text-sm text-ink-muted hover:text-brand transition-colors"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{address}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <div className="flex flex-col gap-1">
            <span>© 2026 VIDYA AI BANK. All rights reserved.</span>
            <span className="text-ink-muted/70 max-w-2xl">
              VIDYA AI BANK is an AI solutions marketplace and not a financial
              institution; all product information is provided for general
              informational purposes only.
            </span>
          </div>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-brand transition-colors">
              About
            </Link>
            <Link href="/faq" className="hover:text-brand transition-colors">
              FAQ
            </Link>
            <Link
              href="/privacy-policy"
              className="hover:text-brand transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/contact"
              className="hover:text-brand transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
