import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactClient } from "@/components/contact/contact-client";
import { getContactConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact | VIDYA AI BANK",
  description:
    "Whether you need a demo, installation support, or training — our team is ready to help you deploy enterprise AI.",
};

export default function ContactPage() {
  const config = getContactConfig();

  return (
    // `useSearchParams` in the client tree requires a Suspense boundary.
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ContactClient config={config} />
    </Suspense>
  );
}
