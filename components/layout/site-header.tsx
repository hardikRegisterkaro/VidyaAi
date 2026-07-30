"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/ai-agents", label: "AI Agents" },
  { href: "/large-language-models", label: "LLMs" },
  { href: "/small-language-models", label: "SLMs" },
  { href: "/ai-platforms", label: "AI Platforms" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Every link in the mobile sheet dismisses it on the way out.
  const close = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className="sticky top-0 z-50 bg-white border-b border-border shadow-[0_1px_3px_rgba(46,29,18,.06)]"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[76px] gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 h-[76px]"
            aria-label="Go to home"
          >
            <Image
              src="/logo.png"
              alt="DSHI VIDYAAI"
              width={327}
              height={432}
              priority
              className="block h-16 w-auto"
            />
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm rounded-md transition-colors",
                  isActive(link.href)
                    ? "text-ink bg-secondary font-semibold"
                    : "text-ink-soft hover:text-ink hover:bg-muted",
                )}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact?tab=vendor"
              className={buttonClasses({
                variant: "outline",
                size: "sm",
                className:
                  "ml-2 border-border bg-transparent text-ink hover:bg-muted hover:text-ink",
              })}
            >
              Become a Vendor
            </Link>
            <Link
              href="/contact"
              className={buttonClasses({
                variant: "accent",
                size: "sm",
                className: "ml-2 border-0",
              })}
            >
              Contact
            </Link>
          </nav>

          <button
            type="button"
            className="lg:hidden text-ink p-2"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-white">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={cn(
                  "px-3 py-2 text-sm rounded-md transition-colors",
                  isActive(link.href)
                    ? "text-ink bg-secondary font-semibold"
                    : "text-ink-soft hover:text-ink hover:bg-muted",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-2">
              <Link
                href="/contact?tab=vendor"
                onClick={close}
                className={buttonClasses({
                  variant: "outline",
                  size: "sm",
                  className:
                    "flex-1 border-border bg-transparent text-ink hover:bg-muted hover:text-ink",
                })}
              >
                Become a Vendor
              </Link>
              <Link
                href="/contact"
                onClick={close}
                className={buttonClasses({
                  variant: "accent",
                  size: "sm",
                  className: "flex-1 border-0",
                })}
              >
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
