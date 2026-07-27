"use client";

import { useRouter } from "next/navigation";
import {
  BarChart3,
  CircleCheck,
  Search,
  Shield,
  Users,
} from "lucide-react";
import { useState } from "react";

import { DotPattern } from "@/components/dot-pattern";
import { Button } from "@/components/ui/button";

const trustSignals = [
  { Icon: Shield, label: "Independently Verified" },
  { Icon: CircleCheck, label: "Enterprise-Grade Only" },
  { Icon: Users, label: "Trusted by Industry Leaders" },
  { Icon: BarChart3, label: "Benchmark-Backed Rankings" },
];

export function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <section className="relative overflow-hidden text-white py-28 sm:py-32 px-4 sm:px-6 lg:px-8 hero-gradient">
      <DotPattern />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-accent/10 rounded-full blur-3xl"
        aria-hidden
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm mb-6 backdrop-blur-xs">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          The Enterprise AI Marketplace
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5 leading-[1.1]">
          Discover &amp; Deploy
          <br />
          <span className="bg-linear-to-r from-white via-blue-200 to-accent bg-clip-text text-transparent">
            AI That Works
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-white/75 mb-10 max-w-2xl mx-auto leading-relaxed">
          The definitive marketplace for enterprise AI — agents, foundation
          models, and platforms, all in one place.
        </p>

        <form
          className="max-w-2xl mx-auto mb-10"
          onSubmit={(event) => {
            event.preventDefault();
            const q = query.trim();
            if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
          }}
        >
          <div className="flex gap-2 bg-white/10 border border-white/20 rounded-xl p-2 backdrop-blur-xs shadow-2xl shadow-black/20 relative">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search agents, models, platforms…"
                aria-label="Search agents, models, platforms"
                className="w-full bg-transparent pl-10 pr-4 py-3 text-white placeholder:text-white/50 outline-hidden text-base"
              />
            </div>
            <Button
              type="submit"
              variant="accent"
              className="h-10 py-2 px-6 rounded-lg shrink-0"
            >
              Search
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
          {trustSignals.map(({ Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-white/60 text-sm"
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
