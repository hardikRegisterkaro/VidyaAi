"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import type { ContactConfig, EnquiryType } from "@/lib/types";

type Tab = "support" | "vendor";

/* ------------------------------------------------------------------ icons */

const enquiryIcons: Record<string, React.ReactNode> = {
  Wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  ),
  MessageCircle: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  GraduationCap: (
    <>
      <path d="M21.42 10.92a1 1 0 0 0 0-1.84l-8.58-3.91a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  Presentation: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8" />
      <path d="M12 17v4" />
    </>
  ),
};

const benefitIcons: Record<string, React.ReactNode> = {
  Users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    </>
  ),
  BarChart3: (
    <>
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </>
  ),
  Globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </>
  ),
};

const Check = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#189a5b"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/* ------------------------------------------------------------- primitives */

const fieldClass =
  "mt-[7px] w-full h-11 px-3.5 border border-[#dde5f0] rounded-lg bg-[#fbfcfe] text-sm text-ink outline-none transition-[border-color,box-shadow,background] duration-200 focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(47,107,246,.13)]";

function FieldLabel({
  children,
  required,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <span className="block text-[12.5px] font-bold text-ink-soft">
      {children} {required && <span className="text-[#e23c3c]">*</span>}
    </span>
  );
}

function CardPanel({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-5 bg-white border border-[#e4e9f2]">
      <div className="px-[26px] py-4 border-b border-hairline-soft text-[11px] font-extrabold tracking-[.14em] text-brand">
        {label}
      </div>
      <div className="px-[26px] pt-6 pb-7">{children}</div>
    </div>
  );
}

function SelectField({
  label,
  options,
  name,
}: {
  label: string;
  options: string[];
  name: string;
}) {
  return (
    <label className="block relative">
      <FieldLabel required>{label}</FieldLabel>
      <select
        name={name}
        required
        defaultValue=""
        className={`${fieldClass} appearance-none cursor-pointer pr-10`}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#7a8ba5"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-3.5 bottom-[15px]"
        aria-hidden
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </label>
  );
}

/* ------------------------------------------------------------------- page */

export function ContactForm({ config }: { config: ContactConfig }) {
  const router = useRouter();
  const params = useSearchParams();
  const tab: Tab = params.get("tab") === "vendor" ? "vendor" : "support";
  const isVendor = tab === "vendor";

  const topics = config.support.enquiryTypes.filter((t) => t.is_active);
  const [topic, setTopic] = useState<EnquiryType | null>(topics[0] ?? null);
  const [picked, setPicked] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /** Tab lives in the URL so the header's "Become a Vendor" link deep-links. */
  const switchTab = (next: Tab) => {
    setSubmitted(false);
    setError(null);
    router.replace(next === "vendor" ? "/contact?tab=vendor" : "/contact", {
      scroll: false,
    });
  };

  const togglePick = (option: string) =>
    setPicked((current) =>
      current.includes(option)
        ? current.filter((x) => x !== option)
        : [...current, option],
    );

  const tabButton = (active: boolean) =>
    `px-5 py-2.5 border-0 rounded-[7px] text-[13px] font-bold cursor-pointer transition-all duration-200 ${
      active
        ? "bg-white text-ink shadow-[0_4px_12px_-4px_rgba(11,32,72,.22)]"
        : "bg-transparent text-ink-muted"
    }`;

  return (
    <section id="form" className="px-5 sm:px-10 pt-12 pb-[84px] scroll-mt-20">
      <div className="max-w-[1240px] mx-auto">
        <div
          role="tablist"
          aria-label="Enquiry type"
          className="inline-flex p-[5px] bg-[#eaeef6] border border-[#e0e7f2] rounded-[10px] gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={!isVendor}
            onClick={() => switchTab("support")}
            className={tabButton(!isVendor)}
          >
            Get Support
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isVendor}
            onClick={() => switchTab("vendor")}
            className={tabButton(isVendor)}
          >
            Become a Vendor
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-6 items-start">
          <div>
            {submitted ? (
              <div className="px-10 py-12 bg-white border border-[#e4e9f2] text-center">
                <span className="inline-grid place-items-center w-[58px] h-[58px] rounded-full bg-[#e7f6ee]">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#189a5b"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.02em] text-ink">
                  {isVendor ? "Application submitted" : "Message sent"}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.6] text-ink-muted">
                  Our team reviews your submission and gets back to you at the
                  email you provided.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-[22px] py-3 border border-[#dde5f0] bg-white text-[13px] font-bold text-ink-soft cursor-pointer transition-all duration-200 hover:bg-[#f1f5fd] hover:border-[#b9cdf3]"
                >
                  Submit another
                </button>
              </div>
            ) : (
              <form
                onSubmit={async (event) => {
                  event.preventDefault();
                  const data = new FormData(event.currentTarget);
                  setSending(true);
                  setError(null);

                  try {
                    const response = await fetch("/api/contact", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        tab,
                        name: data.get("name"),
                        company: data.get("company"),
                        email: data.get("email"),
                        message: data.get("message"),
                        topic: isVendor ? undefined : topic?.label,
                        product: data.get("product"),
                        companySize: data.get("companySize"),
                        productCategory: data.get("productCategory"),
                        website: data.get("website"),
                        integrations: isVendor ? picked : undefined,
                      }),
                    });
                    const result = await response.json().catch(() => null);
                    if (!response.ok || !result?.ok) {
                      throw new Error(
                        result?.error ??
                          "Something went wrong. Please try again.",
                      );
                    }
                    setSubmitted(true);
                  } catch (cause) {
                    setError(
                      cause instanceof Error
                        ? cause.message
                        : "Something went wrong. Please try again.",
                    );
                  } finally {
                    setSending(false);
                  }
                }}
              >
                <h2 className="text-[26px] font-extrabold tracking-[-0.025em] text-ink">
                  {isVendor ? "Vendor Application" : "Send Us a Message"}
                </h2>

                <CardPanel label={isVendor ? "VENDOR DETAILS" : "YOUR DETAILS"}>
                  {!isVendor && topics.length > 0 && (
                    <div className="mb-6">
                      <span className="block text-[12.5px] font-bold text-ink-soft">
                        What can we help with?
                      </span>
                      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {topics.map((option) => {
                          const on = topic?.id === option.id;
                          return (
                            <label
                              key={option.id}
                              className={`flex items-center gap-3 px-4 py-3.5 border rounded-lg cursor-pointer select-none transition-all duration-200 hover:border-brand ${
                                on
                                  ? "bg-[#eaf1ff] border-brand"
                                  : "bg-[#fbfcfe] border-[#dde5f0]"
                              }`}
                            >
                              <input
                                type="radio"
                                name="topic"
                                checked={on}
                                onChange={() => setTopic(option)}
                                className="w-4 h-4 m-0 shrink-0 cursor-pointer accent-[#2f6bf6]"
                              />
                              <svg
                                width="17"
                                height="17"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#2f6bf6"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden
                              >
                                {enquiryIcons[option.icon] ?? (
                                  <circle cx="12" cy="12" r="10" />
                                )}
                              </svg>
                              <span
                                className={`text-[13px] font-bold ${on ? "text-brand-strong" : "text-ink-soft"}`}
                              >
                                {option.label}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-[18px]">
                    <label className="block">
                      <FieldLabel required>Full Name</FieldLabel>
                      <input
                        name="name"
                        required
                        placeholder="Jane Smith"
                        className={fieldClass}
                      />
                    </label>
                    <label className="block">
                      <FieldLabel required>Company</FieldLabel>
                      <input
                        name="company"
                        required
                        placeholder="Acme Corp"
                        className={fieldClass}
                      />
                    </label>
                    <label className="block">
                      <FieldLabel required>Work Email</FieldLabel>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="jane@acme.com"
                        className={fieldClass}
                      />
                    </label>

                    {isVendor && (
                      <>
                        <label className="block">
                          <FieldLabel required>
                            Product / Solution Name
                          </FieldLabel>
                          <input
                            name="product"
                            required
                            placeholder="e.g. SmartAgent Pro"
                            className={fieldClass}
                          />
                        </label>
                        <SelectField
                          name="companySize"
                          label="Company Size"
                          options={config.vendor.companySizes}
                        />
                        <SelectField
                          name="productCategory"
                          label="Product Category"
                          options={config.vendor.productCategories}
                        />
                        <label className="block">
                          <FieldLabel>Product Website</FieldLabel>
                          <input
                            name="website"
                            type="url"
                            placeholder="https://yourproduct.com"
                            className={fieldClass}
                          />
                        </label>
                      </>
                    )}
                  </div>

                  {isVendor && config.vendor.integrationOptions.length > 0 && (
                    <div className="mt-6">
                      <span className="block text-[12.5px] font-bold text-ink-soft">
                        Integration / Deployment Options
                      </span>
                      <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {config.vendor.integrationOptions.map((option) => {
                          const on = picked.includes(option);
                          return (
                            <label
                              key={option}
                              className={`flex items-center gap-2.5 px-3.5 py-3 border rounded-lg text-[12.5px] font-semibold cursor-pointer select-none transition-all duration-200 hover:border-brand ${
                                on
                                  ? "bg-[#eaf1ff] border-brand text-brand-strong"
                                  : "bg-[#fbfcfe] border-[#dde5f0] text-ink-soft"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={on}
                                onChange={() => togglePick(option)}
                                className="w-[17px] h-[17px] m-0 shrink-0 cursor-pointer accent-[#2f6bf6]"
                              />
                              {option}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </CardPanel>

                <CardPanel
                  label={isVendor ? "ADDITIONAL DETAILS" : "MESSAGE *"}
                >
                  <textarea
                    name="message"
                    rows={5}
                    required={!isVendor}
                    placeholder={
                      isVendor
                        ? "Tell us about your product, target market, and why you'd like to join VIDYA AI BANK..."
                        : "Tell us about your use case, timeline, and any questions..."
                    }
                    className="w-full px-3.5 py-3.5 border border-[#dde5f0] rounded-lg bg-[#fbfcfe] text-sm leading-[1.6] text-ink outline-none resize-y transition-[border-color,box-shadow,background] duration-200 focus:border-brand focus:bg-white focus:shadow-[0_0_0_4px_rgba(47,107,246,.13)]"
                  />
                </CardPanel>

                {error && (
                  <p
                    role="alert"
                    className="mt-5 px-4 py-3 border border-[#f3c9c9] bg-[#fdf3f3] text-[13px] font-semibold text-[#b13636]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="mt-5 inline-flex items-center justify-center gap-3 w-full h-[52px] border-0 bg-brand text-white text-[15px] font-bold cursor-pointer transition-[background,transform,box-shadow] duration-200 enabled:hover:bg-brand-strong enabled:hover:-translate-y-px enabled:hover:shadow-[0_16px_32px_-14px_rgba(29,79,208,.55)] active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                  {sending
                    ? "Sending…"
                    : isVendor
                      ? "Submit Application"
                      : "Send Message"}
                </button>
              </form>
            )}
          </div>

          <aside className="lg:sticky lg:top-[86px] flex flex-col gap-5">
            {isVendor ? (
              <>
                <div className="bg-white border border-[#e4e9f2] p-[26px]">
                  <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">
                    Why Partner With Us?
                  </h3>
                  <div className="mt-5 flex flex-col gap-5">
                    {config.vendor.partnerBenefits
                      .filter((b) => b.is_active)
                      .map((benefit) => (
                        <div key={benefit.id} className="flex gap-3.5">
                          <span className="grid place-items-center shrink-0 w-10 h-10 bg-[#eaf1ff]">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="#2f6bf6"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden
                            >
                              {benefitIcons[benefit.icon] ?? (
                                <circle cx="12" cy="12" r="10" />
                              )}
                            </svg>
                          </span>
                          <div>
                            <div className="text-sm font-bold text-ink">
                              {benefit.title}
                            </div>
                            <p className="mt-[5px] text-[13px] leading-[1.6] text-ink-muted">
                              {benefit.description}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="bg-[#0b2352] border border-[#12305e] p-[26px]">
                  <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-white">
                    Onboarding Process
                  </h3>
                  <div className="mt-[18px] flex flex-col">
                    {config.vendor.onboardingSteps.map((step, index) => {
                      const last =
                        index === config.vendor.onboardingSteps.length - 1;
                      return (
                        <div key={step} className="flex gap-3.5">
                          <div className="flex flex-col items-center">
                            <span
                              className={`grid place-items-center shrink-0 w-7 h-7 rounded-full text-xs font-extrabold text-white ${
                                index === 0 ? "bg-brand" : "bg-white/[.14]"
                              }`}
                            >
                              {index + 1}
                            </span>
                            {!last && (
                              <span className="w-0.5 flex-1 min-h-[18px] bg-white/[.16]" />
                            )}
                          </div>
                          <p
                            className={`text-[13.5px] font-semibold leading-[1.55] text-[#dce8fa]/[.88] ${last ? "" : "pb-[18px]"}`}
                          >
                            {step}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white border border-[#e4e9f2] p-[26px]">
                  <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-ink">
                    {config.support.sidebarTitle}
                  </h3>
                  <div className="mt-[18px] flex flex-col gap-3.5">
                    {sidebarPoints(config.support.sidebarContent).map(
                      (point) => (
                        <div
                          key={point}
                          className="flex items-center gap-[11px]"
                        >
                          <Check />
                          <span className="text-[13.5px] font-semibold text-ink-soft">
                            {point}
                          </span>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                <div className="bg-[#0b2352] border border-[#12305e] p-[26px]">
                  <div className="flex items-center gap-2.5">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#8fbcff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 6v6l4 2" />
                    </svg>
                    <h3 className="text-[17px] font-extrabold tracking-[-0.02em] text-white">
                      Response Time
                    </h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[#dce8fa]/[.88]">
                    We typically respond within{" "}
                    <strong className="text-white">1 business day</strong>. For
                    urgent requests, email us directly.
                  </p>
                </div>
              </>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

/** The CMS stores the support sidebar as `<p>` fragments; empty ones are noise. */
function sidebarPoints(html: string): string[] {
  return html
    .split(/<\/?p>/)
    .map((part) => part.replace(/&amp;/g, "&").trim())
    .filter(Boolean);
}
