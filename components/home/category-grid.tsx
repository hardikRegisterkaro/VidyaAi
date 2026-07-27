import Link from "next/link";
import { ArrowRight, Bot, Brain, Building2, Cpu } from "lucide-react";

import { getStats } from "@/lib/data";

export function CategoryGrid() {
  const stats = getStats();

  const categories = [
    {
      href: "/ai-agents",
      title: "AI Agents",
      description:
        "Autonomous agents that execute complex workflows across finance, HR, healthcare, legal, and more.",
      meta: `${stats.totalUseCases} Use Cases · ${stats.totalVendorSolutions} Vendors`,
      Icon: Bot,
      card: "bg-blue-50 border-blue-200 hover:border-blue-400",
      iconWrap: "bg-blue-100",
      iconColor: "text-blue-700",
    },
    {
      href: "/large-language-models",
      title: "Large Language Models",
      description:
        "Frontier foundation models for reasoning, code generation, and content at enterprise scale.",
      meta: `${stats.totalLlms} Models · Open Source & Proprietary`,
      Icon: Brain,
      card: "bg-violet-50 border-violet-200 hover:border-violet-400",
      iconWrap: "bg-violet-100",
      iconColor: "text-violet-700",
    },
    {
      href: "/small-language-models",
      title: "Small Language Models",
      description:
        "Efficient, edge-deployable models for high-volume, low-latency, and on-premise AI applications.",
      meta: `${stats.totalSlms} Models · Open Source & Proprietary`,
      Icon: Cpu,
      card: "bg-emerald-50 border-emerald-200 hover:border-emerald-400",
      iconWrap: "bg-emerald-100",
      iconColor: "text-emerald-700",
    },
    {
      href: "/ai-platforms",
      title: "AI Platforms",
      description:
        "End-to-end MLOps platforms for training, fine-tuning, deploying, and monitoring AI at scale.",
      meta: `${stats.totalAiPlatforms} Platforms`,
      Icon: Building2,
      card: "bg-orange-50 border-orange-200 hover:border-orange-400",
      iconWrap: "bg-orange-100",
      iconColor: "text-orange-700",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold text-accent uppercase tracking-widest mb-2">
          Browse
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
          Explore by Category
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Browse our curated catalog of enterprise-grade AI solutions, vetted
          and benchmarked for production use.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {categories.map((category) => (
          <Link key={category.href} href={category.href} className="group text-left w-full">
            <div
              className={`rounded-xl border-2 p-7 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-lg ${category.card}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${category.iconWrap} flex items-center justify-center`}
                >
                  <category.Icon className={`w-6 h-6 ${category.iconColor}`} />
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {category.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {category.description}
              </p>
              <span className="text-xs font-medium text-muted-foreground bg-background/70 px-3 py-1 rounded-full border">
                {category.meta}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
