"use client";

import { Check, Link2 } from "lucide-react";
import { useCopy } from "./copy-button";

/** Anchor next to a section heading: navigates to the section and copies its full URL. */
export function HeadingAnchor({ id, title }: { id: string; title: string }) {
  const { copied, copy } = useCopy();
  const Icon = copied ? Check : Link2;

  return (
    <a
      href={`#${id}`}
      onClick={() => copy(`${window.location.origin}${window.location.pathname}#${id}`)}
      aria-label={`Copy link to "${title}"`}
      title={copied ? "Link copied" : "Copy link to this section"}
      className="inline-flex size-7 items-center justify-center rounded-md align-middle text-muted-foreground opacity-0 transition hover:bg-muted hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
    >
      <Icon className={copied ? "size-4 text-emerald-500" : "size-4"} aria-hidden />
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </a>
  );
}
