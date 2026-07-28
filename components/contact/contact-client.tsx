"use client";

import {
  ArrowRight,
  CalendarDays,
  Globe,
  Handshake,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Users,
  BarChart3,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { iconFor } from "@/components/contact/icon-registry";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ContactConfig } from "@/lib/types";

type Tab = "support" | "vendor";

/** `?type=demo` on a detail-page CTA preselects the matching enquiry. */
const enquiryFromParam: Record<string, string> = {
  demo: "Request In-Person Demo",
  installation: "Installation & Maintenance",
  training: "Request Training",
};

const partnerIcons = { Users, BarChart3, Globe };

const labelClass =
  "font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-sm";

export function ContactClient({ config }: { config: ContactConfig }) {
  const params = useSearchParams();
  const { support, vendor } = config;

  const [tab, setTab] = useState<Tab>(
    params.get("tab") === "vendor" ? "vendor" : "support",
  );

  const contextName = params.get("context") ?? "";
  const requestedEnquiry = enquiryFromParam[params.get("type") ?? ""];
  const activeTypes = support.enquiryTypes.filter((type) => type.is_active);
  const defaultType =
    activeTypes.find((type) => type.label === requestedEnquiry) ??
    activeTypes.at(-1);

  const [enquiryId, setEnquiryId] = useState<number | undefined>(
    defaultType?.id,
  );
  const [sent, setSent] = useState<Tab | null>(null);

  const heading = tab === "vendor" ? vendor.title : support.heading;
  const subheading = tab === "vendor" ? vendor.subtitle : support.subheading;

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-gradient py-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgb(18, 121, 248) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgb(18, 121, 248) 0%, transparent 40%)",
          }}
          aria-hidden
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 tracking-tight">
              {heading}
            </h1>
            <p className="text-primary-foreground/70 text-lg leading-relaxed">
              {subheading}
            </p>
          </div>
        </div>
      </div>

      {/* Contact cards, pulled up to overlap the gradient. */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="rounded-xl border bg-card p-5 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground text-sm">Email Us</p>
              <a
                href={`mailto:${support.email}`}
                className="text-muted-foreground text-sm hover:text-accent transition-colors break-all"
              >
                {support.email}
              </a>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground text-sm">Call Us</p>
              <p className="text-muted-foreground text-sm">{support.phone}</p>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-5 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow">
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <div className="min-w-0">
              <p className="font-semibold text-foreground text-sm">Address</p>
              <p className="text-muted-foreground text-sm whitespace-pre-wrap">
                {support.address}
              </p>
            </div>
          </div>

          <a
            href="#contact-form"
            className="rounded-xl border bg-card p-5 shadow-lg flex items-start gap-4 hover:shadow-xl transition-shadow text-left group"
          >
            <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">
                Book a Meeting
              </p>
              <p className="text-muted-foreground text-sm group-hover:text-accent transition-colors flex items-center gap-1">
                Schedule a call <ArrowRight className="w-3 h-3" />
              </p>
            </div>
          </a>
        </div>
      </div>

      <div
        id="contact-form"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 scroll-mt-20"
      >
        <div className="flex gap-1 mb-8 p-1 rounded-xl bg-muted w-fit">
          {(
            [
              { value: "support", label: "Get Support", Icon: MessageSquare },
              { value: "vendor", label: "Become a Vendor", Icon: Handshake },
            ] as const
          ).map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setTab(value)}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all",
                tab === value
                  ? "bg-background text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3">
            {tab === "support" ? (
              <>
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Send Us a Message
                </h2>
                <form
                  className="space-y-5"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSent("support");
                  }}
                >
                  <div>
                    <span className="text-sm font-medium mb-3 block">
                      What can we help with?
                    </span>
                    <div className="grid grid-cols-2 gap-3">
                      {activeTypes.map((type) => {
                        const Icon = iconFor(type.icon);
                        const active = enquiryId === type.id;
                        return (
                          <label
                            key={type.id}
                            className={cn(
                              "flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all text-sm",
                              active
                                ? "border-accent bg-accent/5 shadow-xs"
                                : "border-border hover:border-muted-foreground/30",
                            )}
                          >
                            <input
                              className="sr-only"
                              type="radio"
                              name="inquiryType"
                              value={type.id}
                              checked={active}
                              onChange={() => setEnquiryId(type.id)}
                            />
                            <Icon
                              className={cn(
                                "w-4 h-4 shrink-0",
                                active
                                  ? "text-accent"
                                  : "text-muted-foreground",
                              )}
                            />
                            <span
                              className={
                                active
                                  ? "font-medium text-foreground"
                                  : "text-muted-foreground"
                              }
                            >
                              {type.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass} htmlFor="gen-name">
                        Full Name *
                      </label>
                      <Input
                        id="gen-name"
                        name="name"
                        placeholder="Jane Smith"
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <label className={labelClass} htmlFor="gen-company">
                        Company *
                      </label>
                      <Input
                        id="gen-company"
                        name="company"
                        placeholder="Acme Corp"
                        required
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="gen-email">
                      Work Email *
                    </label>
                    <Input
                      id="gen-email"
                      name="email"
                      type="email"
                      placeholder="jane@acme.com"
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="gen-message">
                      Message *
                    </label>
                    <textarea
                      id="gen-message"
                      name="message"
                      rows={5}
                      required
                      defaultValue={
                        contextName
                          ? `I'd like to know more about ${contextName}.`
                          : ""
                      }
                      placeholder="Tell us about your use case, timeline, and any questions…"
                      className="mt-1.5 w-full border rounded-lg px-3 py-2.5 text-sm bg-background focus:outline-hidden focus:ring-2 focus:ring-ring resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>

                  {sent === "support" && (
                    <p className="text-sm text-accent" role="status">
                      Thanks — your message has been queued. We typically reply
                      within 1 business day.
                    </p>
                  )}
                </form>
              </>
            ) : (
              <>
                <h2 className="text-xl font-bold text-foreground mb-6">
                  Vendor Application
                </h2>
                <form
                  className="space-y-5"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSent("vendor");
                  }}
                >
                  <div className="space-y-4 rounded-xl border-2 border-dashed border-accent/30 bg-accent/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                      Vendor Details
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass} htmlFor="v-name">
                          Full Name *
                        </label>
                        <Input
                          id="v-name"
                          name="name"
                          placeholder="Jane Smith"
                          required
                          className="mt-1.5"
                        />
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="v-company">
                          Company *
                        </label>
                        <Input
                          id="v-company"
                          name="company"
                          placeholder="Acme Corp"
                          required
                          className="mt-1.5"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="v-email">
                        Work Email *
                      </label>
                      <Input
                        id="v-email"
                        name="email"
                        type="email"
                        placeholder="jane@acme.com"
                        required
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="productName">
                        Product / Solution Name *
                      </label>
                      <Input
                        id="productName"
                        name="productName"
                        placeholder="e.g. SmartAgent Pro"
                        required
                        className="mt-1.5"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className={labelClass} htmlFor="companySize">
                          Company Size *
                        </label>
                        <select
                          id="companySize"
                          name="companySize"
                          required
                          defaultValue=""
                          className="mt-1.5 w-full border rounded-lg px-3 py-2 text-sm bg-background focus:outline-hidden focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Select size…</option>
                          {vendor.companySizes.map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelClass} htmlFor="productCategory">
                          Product Category *
                        </label>
                        <select
                          id="productCategory"
                          name="productCategory"
                          required
                          defaultValue=""
                          className="mt-1.5 w-full border rounded-lg px-3 py-2 text-sm bg-background focus:outline-hidden focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Select category…</option>
                          {vendor.productCategories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={labelClass} htmlFor="website">
                        Product Website
                      </label>
                      <Input
                        id="website"
                        name="website"
                        type="url"
                        placeholder="https://yourproduct.com"
                        className="mt-1.5"
                      />
                    </div>

                    <div>
                      <span className={cn(labelClass, "mb-2 block")}>
                        Integration / Deployment Options
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {vendor.integrationOptions.map((option) => (
                          <label
                            key={option}
                            className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                          >
                            <input
                              type="checkbox"
                              name="integrationOptions"
                              value={option}
                              className="rounded border-border text-accent focus:ring-accent"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="v-details">
                      Additional Details
                    </label>
                    <Textarea
                      id="v-details"
                      name="details"
                      rows={4}
                      placeholder="Tell us about your product, target market, and why you'd like to join VIDYA AI BANK…"
                      className="mt-1.5 rounded-lg resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="gap-2">
                    <Send className="w-4 h-4" />
                    Submit Application
                  </Button>

                  {sent === "vendor" && (
                    <p className="text-sm text-accent" role="status">
                      Thanks — your application has been queued for review.
                    </p>
                  )}
                </form>
              </>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            {tab === "support" ? (
              <>
                <div className="rounded-2xl border bg-card p-6 shadow-xs">
                  <h3 className="font-semibold text-foreground mb-4">
                    {support.sidebarTitle}
                  </h3>
                  <div
                    className="text-sm text-muted-foreground [&_p]:mb-2 [&_p:empty]:hidden [&_p:last-child]:mb-0"
                    dangerouslySetInnerHTML={{ __html: support.sidebarContent }}
                  />
                </div>
                <div className="rounded-2xl border bg-card p-6 shadow-xs">
                  <h3 className="font-semibold text-foreground mb-2">
                    Response Time
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    We typically respond within{" "}
                    <strong className="text-foreground">1 business day</strong>.
                    For urgent requests, email us directly.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="rounded-2xl border-2 border-accent/20 bg-accent/5 p-6 shadow-xs">
                  <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Handshake className="w-5 h-5 text-accent" />
                    Why Partner With Us?
                  </h3>
                  <ul className="space-y-4">
                    {vendor.partnerBenefits
                      .filter((benefit) => benefit.is_active)
                      .map((benefit) => {
                        const Icon =
                          partnerIcons[
                            benefit.icon as keyof typeof partnerIcons
                          ] ?? Globe;
                        return (
                          <li
                            key={benefit.id}
                            className="flex items-start gap-3"
                          >
                            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                              <Icon className="w-4 h-4 text-accent" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {benefit.title}
                              </p>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {benefit.description}
                              </p>
                            </div>
                          </li>
                        );
                      })}
                  </ul>
                </div>

                <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
                  <h3 className="font-semibold mb-2">Onboarding Process</h3>
                  <ol className="space-y-2 text-sm text-primary-foreground/70 list-decimal list-inside">
                    {vendor.onboardingSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
