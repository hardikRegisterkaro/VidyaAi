import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CircleHelp,
  Eye,
  Globe,
  Target,
  Zap,
} from "lucide-react";

import { iconFor } from "@/components/contact/icon-registry";
import { buttonClasses } from "@/components/ui/button";
import { getAbout } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us | VIDYA AI BANK",
  description:
    "VIDYA AI BANK helps organizations navigate the fast-moving AI landscape with confidence. We curate, benchmark, and certify the best AI solutions.",
};

/** Radial wash layered over the navy panels on this page. */
const radialWash =
  "radial-gradient(circle at 30% 40%, hsl(213, 94%, 52%) 0%, transparent 50%), radial-gradient(circle at 70% 80%, hsl(213, 94%, 52%) 0%, transparent 40%)";

export default function AboutPage() {
  const about = getAbout();

  const stats = [
    { Icon: Zap, value: `${about.aiProductCount}`, label: "AI Products" },
    { Icon: Target, value: `${about.totalCategories}`, label: "Categories" },
    {
      Icon: Award,
      value: `${about.totalVendorSolutions}`,
      label: "Vendors Evaluated",
    },
    { Icon: Globe, value: "100%", label: "Free to Browse" },
  ];

  const process = about.process
    .filter((step) => step.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  const values = about.values
    .filter((value) => value.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  return (
    <div className="min-h-screen bg-background">
      <section className="hero-gradient py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: radialWash }}
          aria-hidden
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/logo.png"
              alt="VIDYA AI BANK"
              width={200}
              height={80}
              className="h-20 w-auto mb-8 drop-shadow-lg"
            />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-5 tracking-tight leading-tight">
              The Enterprise AI Marketplace
              <br />
              <span className="text-accent">Built on Trust</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg max-w-2xl leading-relaxed mb-8">
              VIDYA AI BANK helps organizations navigate the fast-moving AI
              landscape with confidence. We curate, benchmark, and certify the
              best AI solutions so you can move from evaluation to deployment —
              faster and with fewer risks.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/ai-agents"
                className={buttonClasses({
                  variant: "secondary",
                  size: "lg",
                  className: "gap-2",
                })}
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className={buttonClasses({
                  variant: "outline",
                  size: "lg",
                  className:
                    "bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
                })}
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ Icon, value, label }) => (
            <div
              key={label}
              className="rounded-xl border bg-card p-5 shadow-lg text-center hover:shadow-xl transition-shadow"
            >
              <Icon className="w-6 h-6 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{value}</div>
              <div className="text-xs text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-card p-8 relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="absolute top-0 left-0 w-1 h-full bg-primary rounded-l-2xl" />
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Our Mission
            </h2>
            <div
              className="text-muted-foreground text-sm leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: about.mission }}
            />
          </div>

          <div className="rounded-2xl border bg-card p-8 relative overflow-hidden group hover:shadow-lg transition-shadow">
            <div className="absolute top-0 left-0 w-1 h-full bg-accent rounded-l-2xl" />
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-accent" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Our Vision
            </h2>
            <div
              className="text-muted-foreground text-sm leading-relaxed [&_p]:mb-2 [&_p:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: about.vision }}
            />
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 mb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-2">
              Our Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              How We Work
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((step) => (
              <div key={step.id} className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0">
                    <CircleHelp className="w-5 h-5" />
                  </div>
                  <div className="hidden md:block flex-1 h-px bg-border" />
                </div>
                <h3 className="font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-2">
            What We Stand For
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            Our Values
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((value) => {
            const Icon = iconFor(value.icon);
            return (
              <div
                key={value.id}
                className="rounded-2xl border bg-card p-6 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-2xl bg-primary p-10 sm:p-14 text-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, hsl(213, 94%, 52%) 0%, transparent 60%)",
            }}
            aria-hidden
          />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4">
              Ready to Find Your AI Solution?
            </h2>
            <p className="text-primary-foreground/70 max-w-lg mx-auto mb-8">
              Browse our curated marketplace or talk to our team about your
              specific enterprise AI needs.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/ai-agents"
                className={buttonClasses({
                  variant: "secondary",
                  size: "lg",
                  className: "gap-2",
                })}
              >
                Browse Marketplace <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className={buttonClasses({
                  variant: "outline",
                  size: "lg",
                  className:
                    "bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
                })}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
