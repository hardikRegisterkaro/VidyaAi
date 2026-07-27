"use client";

import { Check, Copy, Share2 } from "lucide-react";
import { useState } from "react";

import { LinkedinIcon, TwitterIcon } from "@/components/icons";
import { Button, buttonClasses } from "@/components/ui/button";

const SITE = "https://www.vidyaaibank.com";

export function ShareBar({
  title,
  path,
}: {
  /** Text used as the tweet body, e.g. `GLM5.2 — Large Language Models`. */
  title: string;
  /** Route path of the page being shared, e.g. `/large-language-models/23`. */
  path: string;
}) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE}${path}`;

  const copy = async () => {
    // `navigator.clipboard` needs a secure context; ignore failures silently.
    try {
      await navigator.clipboard.writeText(
        typeof window === "undefined" ? url : window.location.href,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const iconButton = buttonClasses({
    variant: "outline",
    className: "h-8 w-8",
  });

  return (
    <div className="bg-card/80 backdrop-blur-xs rounded-full shadow-xs border px-1">
      <div className="flex items-center gap-2">
        <span className="text-xs text-muted-foreground flex items-center gap-1">
          <Share2 className="w-3.5 h-3.5" /> Share
        </span>
        <Button
          variant="outline"
          className="h-8 w-8 px-0"
          title="Copy link"
          aria-label="Copy link"
          onClick={copy}
        >
          {copied ? (
            <Check className="w-3.5 h-3.5" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </Button>
        <a
          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={iconButton}
          title="Share on Twitter"
          aria-label="Share on Twitter"
        >
          <TwitterIcon className="w-3.5 h-3.5" />
        </a>
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={iconButton}
          title="Share on LinkedIn"
          aria-label="Share on LinkedIn"
        >
          <LinkedinIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
