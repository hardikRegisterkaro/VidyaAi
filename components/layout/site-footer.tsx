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

const serviceLinks = [
  { href: "/contact?enquiry=demo", label: "Request a Demo" },
  { href: "/contact?enquiry=installation", label: "Installation & Support" },
  { href: "/contact?enquiry=training", label: "Training Programs" },
];

export function SiteFooter() {
  // Single source of truth — the contact page renders the same values.
  const { email, address } = getContactConfig().support;

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      {/* Conversion band, pinned above the footer on every route. */}
      <div className="border-b border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg">
              Ready to deploy enterprise AI?
            </h3>
            <p className="text-primary-foreground/60 text-sm">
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
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <Link
              href="/"
              className="inline-block mb-4"
              aria-label="Go to home"
            >
              <Image
                src="/logo.png"
                alt="VIDYA AI BANK"
                width={140}
                height={56}
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs mb-5">
              The enterprise marketplace for AI products — discover, evaluate,
              and deploy AI Agents, LLMs, SLMs, and AI Platforms.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{email}</span>
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-start gap-2 text-sm text-primary-foreground/70 hover:text-accent transition-colors max-w-xs"
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{address}</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {exploreLinks.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors group text-left"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors text-left"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors text-left"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/40">
          <div className="flex flex-col gap-1">
            <span>© 2026 VIDYA AI BANK. All rights reserved.</span>
            <span className="text-primary-foreground/35 max-w-2xl">
              VIDYA AI BANK is an AI solutions marketplace and not a financial
              institution; all product information is provided for general
              informational purposes only.
            </span>
          </div>
          <div className="flex gap-6">
            <Link
              href="/about"
              className="hover:text-primary-foreground/70 transition-colors"
            >
              About
            </Link>
            <Link
              href="/faq"
              className="hover:text-primary-foreground/70 transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/privacy-policy"
              className="hover:text-primary-foreground/70 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/contact"
              className="hover:text-primary-foreground/70 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
