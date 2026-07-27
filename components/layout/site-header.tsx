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
      className="sticky top-0 z-50 bg-primary border-b border-primary/20 shadow-md"
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 h-14"
            aria-label="Go to home"
          >
            <div className="h-14 flex items-center">
              <Image
                src="/logo.png"
                alt="VIDYA AI BANK"
                width={140}
                height={56}
                priority
                className="block h-14 w-auto"
              />
            </div>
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
                    ? "text-primary-foreground bg-white/15 font-medium"
                    : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10",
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
                  "ml-2 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground",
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
            className="lg:hidden text-primary-foreground p-2"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-primary-foreground/10 bg-primary">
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
                    ? "text-primary-foreground bg-white/15 font-medium"
                    : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-white/10",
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
                    "flex-1 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground",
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
