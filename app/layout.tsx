import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** Display face for the redesigned sections. */
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vidyaaibank.com"),
  title: "VIDYA AI BANK",
  description:
    "VIDYA AI BANK — The enterprise marketplace for AI Agents, LLMs, SLMs, and AI Platforms. Discover, compare, and deploy production-ready AI.",
  authors: [{ name: "VIDYA AI BANK" }],
  keywords: [
    "AI marketplace",
    "enterprise AI",
    "AI agents",
    "LLM",
    "SLM",
    "AI platforms",
    "AI comparison",
    "AI deployment",
    "AI benchmarks",
    "MLOps",
  ],
  robots: "index, follow",
  icons: { icon: "/favicon.png" },
  openGraph: {
    title: "VIDYA AI BANK",
    description:
      "VIDYA AI BANK — The enterprise marketplace for AI Agents, LLMs, SLMs, and AI Platforms. Discover, compare, and deploy production-ready AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VIDYA AI BANK",
    description:
      "The enterprise marketplace for AI Agents, LLMs, SLMs, and AI Platforms.",
    images: ["https://vidyaaibank.com/favicon.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <div className="flex flex-col min-h-screen">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
