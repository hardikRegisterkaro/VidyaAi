"use client";

import { Mail } from "lucide-react";
import { useState } from "react";

import { DotPattern } from "@/components/dot-pattern";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="relative overflow-hidden hero-gradient text-white">
      <DotPattern opacity={0.03} />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <Mail className="w-10 h-10 mx-auto mb-4 text-accent" />
        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Stay Ahead in Enterprise AI
        </h2>
        <p className="text-white/70 mb-8 max-w-lg mx-auto">
          Get the latest AI product listings, benchmark updates, and industry
          insights delivered to your inbox.
        </p>

        <form
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(event) => {
            event.preventDefault();
            if (email.trim()) setSubmitted(true);
          }}
        >
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            aria-label="Email address"
            className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 outline-hidden focus:ring-2 focus:ring-accent text-sm backdrop-blur-xs"
          />
          <Button
            type="submit"
            variant="accent"
            className="h-10 py-2 px-6 rounded-lg shrink-0"
          >
            Subscribe
          </Button>
        </form>

        <p className="text-xs text-white/40 mt-4" role="status">
          {submitted
            ? "Thanks — you're on the list."
            : "No spam. Unsubscribe anytime."}
        </p>
      </div>
    </section>
  );
}
