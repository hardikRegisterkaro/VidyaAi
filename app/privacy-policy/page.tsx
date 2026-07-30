import type { Metadata } from "next";
import Link from "next/link";

import { CELL } from "@/components/interactive-grid";
import { LegalActions } from "@/components/legal/legal-actions";
import { LegalToc } from "@/components/legal/legal-toc";
import { Reveal } from "@/components/reveal";
import { getContactConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy | VIDYA AI BANK",
  description:
    "How Vidya AI Bank collects, uses, and protects information when you browse the catalog, request a demo, or list a solution as a vendor.",
};

/** Shown in the hero and in "Changes to this policy" — bump when the copy changes. */
const LAST_UPDATED = "28 July 2026";

const darkGrid =
  "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)";

const lightGrid =
  "linear-gradient(rgba(89,59,39,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(89,59,39,.045) 1px, transparent 1px)";

type Block =
  | { kind: "p"; text: string }
  | { kind: "list"; items: { lead?: string; text: string }[] }
  | { kind: "checks"; items: string[] };

interface Section {
  id: string;
  toc: string;
  title: string;
  blocks: Block[];
}

const summary = [
  {
    title: "We collect what you send us",
    body: "Contact details from demo, support, and vendor forms — plus basic usage data from the site.",
  },
  {
    title: "We do not sell your data",
    body: "Enquiries are shared only with the vendor you asked about, and with the providers that run our systems.",
  },
  {
    title: "You stay in control",
    body: "Ask us for a copy, a correction, or deletion of your information at any time.",
  },
];

function buildSections(email: string): Section[] {
  return [
    {
      id: "overview",
      toc: "Overview",
      title: "Overview",
      blocks: [
        {
          kind: "p",
          text: "Vidya AI Bank operates a marketplace where enterprise teams discover and evaluate AI solutions, and where vendors publish listings. This policy explains what information we handle in the course of running that marketplace, why we handle it, and the choices available to you. It applies to our website and to the enquiry, support, and vendor-onboarding services connected to it.",
        },
        {
          kind: "p",
          text: "Where a solution you find here is later deployed inside your organisation, the vendor's own privacy terms govern the data processed by that solution. This policy covers our marketplace, not the products listed on it.",
        },
      ],
    },
    {
      id: "collect",
      toc: "Information we collect",
      title: "Information we collect",
      blocks: [
        { kind: "p", text: "We collect three kinds of information." },
        {
          kind: "list",
          items: [
            {
              lead: "Information you give us.",
              text: "Your name, work email, company, role, and the message you write when you request a demo, ask for installation or training support, or apply to list a solution.",
            },
            {
              lead: "Vendor listing information.",
              text: "Company details, product descriptions, documentation, and the contacts a vendor nominates for enquiries. Listing content is published on the marketplace.",
            },
            {
              lead: "Technical and usage data.",
              text: "Pages viewed, searches and filters used, referring links, approximate location derived from IP address, browser and device type.",
            },
          ],
        },
        {
          kind: "p",
          text: "We do not ask for special category data, and we ask that you keep confidential material out of free-text enquiry fields.",
        },
      ],
    },
    {
      id: "use",
      toc: "How we use it",
      title: "How we use it",
      blocks: [
        {
          kind: "checks",
          items: [
            "Route demo, support, and training requests to the right team and follow up on them.",
            "Publish and maintain listings, verify vendor details, and keep the catalog accurate.",
            "Understand which use cases and searches matter so we can organise the catalog better.",
            "Prevent abuse, keep records we are required to keep, and respond to lawful requests.",
          ],
        },
        {
          kind: "p",
          text: "We rely on your consent where you submit an enquiry, on our legitimate interest in running and improving the marketplace, and on legal obligation where retention is required. We do not use your information for automated decisions that affect you.",
        },
      ],
    },
    {
      id: "sharing",
      toc: "Sharing with vendors",
      title: "Sharing with vendors and providers",
      blocks: [
        {
          kind: "p",
          text: "When you request a demo or ask a question about a specific solution, we pass your enquiry to that vendor so they can respond. We tell you which vendor at the point of submission, and we share nothing beyond what the enquiry contains.",
        },
        {
          kind: "p",
          text: "We also use service providers to host our site, send email, and measure usage. They act on our instructions under contract. Beyond these cases we disclose information only where required by law, or as part of a merger or acquisition — in which case this policy continues to apply until you are notified otherwise.",
        },
        {
          kind: "p",
          text: "We never sell personal information, and we do not share it with vendors you have not asked about.",
        },
      ],
    },
    {
      id: "cookies",
      toc: "Cookies and analytics",
      title: "Cookies and analytics",
      blocks: [
        {
          kind: "p",
          text: "We use a small number of cookies: essential ones that keep the site working and remember your preferences, and analytics cookies that tell us which pages and searches are used. Analytics data is aggregated and is not used to identify you individually.",
        },
        {
          kind: "p",
          text: "You can clear or block cookies in your browser settings. Essential cookies cannot be switched off without affecting how the site behaves.",
        },
      ],
    },
    {
      id: "retention",
      toc: "Retention and security",
      title: "Retention and security",
      blocks: [
        {
          kind: "p",
          text: "We keep enquiry records for as long as needed to handle the request and for a reasonable period afterwards, and vendor listing records for as long as the listing is active. Where we are required to retain records for tax or legal reasons, we keep them for that period and no longer.",
        },
        {
          kind: "p",
          text: "Access to information is limited to staff who need it. Data is encrypted in transit, systems are access-controlled, and we review our providers' security posture as part of onboarding them.",
        },
      ],
    },
    {
      id: "rights",
      toc: "Your rights",
      title: "Your rights",
      blocks: [
        {
          kind: "p",
          text: "Depending on where you live, you may ask us to give you a copy of your information, correct it, delete it, restrict how we use it, or object to a particular use. You can also withdraw consent for marketing at any time.",
        },
        {
          kind: "p",
          text: `Write to ${email} and we will respond within the timeframe the applicable law sets — usually thirty days. If you are unhappy with our response, you may complain to your local data protection authority.`,
        },
      ],
    },
    {
      id: "transfers",
      toc: "International transfers",
      title: "International transfers",
      blocks: [
        {
          kind: "p",
          text: "Our providers and some vendors operate in other countries. Where information moves across a border, we rely on recognised transfer mechanisms — such as standard contractual clauses — and satisfy ourselves that the receiving party protects it to a comparable standard.",
        },
      ],
    },
    {
      id: "changes",
      toc: "Changes to this policy",
      title: "Changes to this policy",
      blocks: [
        {
          kind: "p",
          text: "We update this policy when our practices or the law change. The date at the top of the page always reflects the current version, and material changes are announced on the site before they take effect.",
        },
      ],
    },
    {
      id: "contact-legal",
      toc: "Contact us",
      title: "Contact us",
      blocks: [
        {
          kind: "p",
          text: "Questions about this policy, or a request about your information, can go to our privacy team. General enquiries reach the same people through the contact form.",
        },
      ],
    },
  ];
}

export default function PrivacyPolicyPage() {
  const email = getContactConfig().support.email;
  const sections = buildSections(email);
  const toc = sections.map((s) => ({ id: s.id, label: s.toc }));

  return (
    <div className="font-display bg-canvas">
      {/* ------------------------------------------------------------ hero */}
      <header
        className="relative overflow-hidden px-5 sm:px-10 pt-16 pb-[88px]"
        style={{
          background:
            "linear-gradient(158deg, #1f1207 0%, #3a2312 46%, #6a4520 78%, #8a5c28 100%)",
        }}
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: darkGrid,
            backgroundSize: `${CELL}px ${CELL}px`,
            maskImage:
              "radial-gradient(140% 130% at 25% 0%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(140% 130% at 25% 0%, #000 40%, transparent 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-[200px] right-[4%] w-[660px] h-[540px] animate-glow-drift"
          style={{
            background:
              "radial-gradient(circle, rgba(199,154,85,.22), transparent 66%)",
          }}
        />

        <div className="relative max-w-[1240px] mx-auto">
          <div className="flex items-center justify-between gap-6 flex-wrap pb-5 border-b border-white/[.12] animate-rise-in">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 flex-wrap"
            >
              <Link
                href="/"
                className="text-[12.5px] font-semibold text-[#e5d8c4]/[.66] hover:text-white transition-colors"
              >
                Home
              </Link>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(223,208,187,.4)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="text-[12.5px] font-semibold text-[#e5d8c4]/[.66]">
                Legal
              </span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(223,208,187,.4)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="text-[12.5px] font-bold text-white">
                Privacy Policy
              </span>
            </nav>

            <LegalActions />
          </div>

          <div
            className="mt-11 grid grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] gap-10 lg:gap-16 items-end animate-rise-in"
            style={{ animationDelay: "0.1s" }}
          >
            <div>
              <span className="inline-flex items-center gap-2.5 pl-3 pr-[15px] py-[7px] rounded-full bg-white/[.09] border border-white/20 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d9b678] animate-blink" />
                <span className="text-[11.5px] font-extrabold tracking-[.14em] text-[#f5ede0]/[.92]">
                  LEGAL
                </span>
              </span>

              <h1
                className="mt-[22px] text-[34px] sm:text-[46px] lg:text-[54px] leading-[.99] tracking-[-0.045em] font-bold text-white"
                style={{ textShadow: "0 6px 30px rgba(28,17,10,.45)" }}
              >
                Privacy{" "}
                <span
                  style={{
                    background: "linear-gradient(96deg, #ffffff, #e3c994)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Policy
                </span>
              </h1>

              <p className="mt-6 max-w-[640px] text-[17px] sm:text-[18.5px] leading-[1.62] text-[#ede1cc]/[.84]">
                How Vidya AI Bank collects, uses, and protects information when
                you browse the catalog, request a demo, or list a solution as a
                vendor.
              </p>
            </div>

            <div className="flex flex-col gap-px bg-white/[.12] border border-white/[.16] rounded-[14px] overflow-hidden backdrop-blur-md">
              <div className="px-6 py-5 bg-white/[.06]">
                <div className="text-[11px] font-extrabold tracking-[.14em] text-[#d9b678]">
                  LAST UPDATED
                </div>
                <div className="mt-2 text-[15px] font-semibold text-white">
                  {LAST_UPDATED}
                </div>
              </div>
              <div className="px-6 py-5 bg-white/[.06]">
                <div className="text-[11px] font-extrabold tracking-[.14em] text-[#d9b678]">
                  APPLIES TO
                </div>
                <div className="mt-2 text-[15px] font-semibold text-white">
                  vidyaaibank.com and related services
                </div>
              </div>
              <div className="px-6 py-5 bg-white/[.06]">
                <div className="text-[11px] font-extrabold tracking-[.14em] text-[#d9b678]">
                  PRIVACY CONTACT
                </div>
                <a
                  href={`mailto:${email}`}
                  className="mt-2 inline-block text-[15px] font-semibold text-white hover:text-[#e3c994] transition-colors break-all"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------ body */}
      <section className="relative px-5 sm:px-10 pb-[88px]">
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: lightGrid,
              backgroundSize: `${CELL}px ${CELL}px`,
              maskImage:
                "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
              WebkitMaskImage:
                "radial-gradient(120% 100% at 50% 0%, #000 28%, transparent 92%)",
            }}
          />
          <div
            className="absolute -top-[140px] left-1/2 -translate-x-1/2 w-[960px] h-[480px]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(160,114,47,.13), transparent 68%)",
            }}
          />
        </div>

        <div className="relative max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] gap-10 items-start">
          <LegalToc items={toc} />

          <div className="flex flex-col gap-5">
            {/* Summary card overlaps the hero, as in the design. */}
            <Reveal>
              <div className="-mt-11 rounded-2xl bg-white/[.96] border border-[rgba(89,59,39,.1)] shadow-[0_44px_88px_-44px_rgba(46,29,18,.45)] overflow-hidden">
                <div className="flex items-center gap-3.5 px-6 sm:px-[34px] py-[22px] border-b border-hairline-soft bg-[#fdfbf7]">
                  <span
                    className="grid place-items-center w-10 h-10 rounded-[11px]"
                    style={{
                      background: "linear-gradient(150deg, #8a6127, #7c5522)",
                      boxShadow: "0 12px 24px -12px #8a6127",
                    }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-[11px] font-extrabold tracking-[.14em] text-brand">
                      SUMMARY
                    </div>
                    <div className="mt-1 text-[15px] font-bold tracking-[-0.02em] text-[#2e1d12]">
                      The short version
                    </div>
                  </div>
                </div>
                <div className="px-6 sm:px-[34px] pt-[30px] pb-[34px] grid grid-cols-1 md:grid-cols-3 gap-[22px]">
                  {summary.map((item) => (
                    <div key={item.title}>
                      <div className="text-[14.5px] font-bold text-[#3f2917]">
                        {item.title}
                      </div>
                      <p className="mt-2 text-[14.5px] leading-[1.72] text-[#6e5a44]">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="group relative overflow-hidden rounded-2xl px-6 sm:px-[34px] pt-[34px] pb-9 bg-white border border-[rgba(89,59,39,.09)] shadow-[0_22px_46px_-32px_rgba(46,29,18,.3)] transition-[border-color,box-shadow] duration-300 hover:border-[#d5bf9b] scroll-mt-24"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                  style={{
                    background: "linear-gradient(90deg, #8a6127, #d7b372)",
                  }}
                />

                <div className="flex items-center gap-3">
                  <span className="text-[11.5px] font-extrabold tracking-[.14em] text-[#7d6a55]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 h-px bg-[rgba(89,59,39,.1)]" />
                </div>

                <h2 className="mt-3.5 text-[22px] sm:text-[25px] leading-[1.16] tracking-[-0.03em] font-extrabold text-[#2e1d12]">
                  {section.title}
                </h2>

                {section.blocks.map((block, i) => {
                  if (block.kind === "p") {
                    return (
                      <p
                        key={i}
                        className="mt-3.5 text-base leading-[1.8] text-[#6e5a44]"
                      >
                        {block.text}
                      </p>
                    );
                  }

                  if (block.kind === "list") {
                    return (
                      <ul key={i} className="mt-4 flex flex-col gap-3.5">
                        {block.items.map((item) => (
                          <li key={item.text} className="flex gap-3">
                            <span
                              aria-hidden
                              className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0"
                            />
                            <span className="text-base leading-[1.8] text-[#6e5a44]">
                              {item.lead && (
                                <strong className="font-bold text-[#3f2917]">
                                  {item.lead}{" "}
                                </strong>
                              )}
                              {item.text}
                            </span>
                          </li>
                        ))}
                      </ul>
                    );
                  }

                  return (
                    <ul key={i} className="mt-4 grid grid-cols-1 gap-3">
                      {block.items.map((text) => (
                        <li key={text} className="flex gap-3">
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#6e7a46"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mt-1 shrink-0"
                            aria-hidden
                          >
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                          <span className="text-base leading-[1.8] text-[#6e5a44]">
                            {text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                })}

                {section.id === "contact-legal" && (
                  <div className="mt-5 flex items-center gap-3 flex-wrap">
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-2.5 px-5 py-3 rounded-[10px] bg-brand text-white text-[13.5px] font-bold transition-colors duration-200 hover:bg-brand-strong"
                    >
                      {email}
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex items-center px-5 py-3 rounded-[10px] bg-white border border-[#e3d9cb] text-[13.5px] font-bold text-ink-soft transition-colors duration-200 hover:border-[#c9ae85]"
                    >
                      Contact form
                    </Link>
                  </div>
                )}
              </section>
            ))}

            <p className="mt-1 text-[13px] leading-[1.7] text-[#79654f]">
              This policy is provided for general information and is not legal
              advice. Vidya AI Bank is an AI solutions marketplace and not a
              financial institution.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
