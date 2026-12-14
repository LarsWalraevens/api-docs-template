"use client";

import { Check, Link2, X } from "lucide-react";
import { CopyAnnouncement, useCopy } from "./copy-button";

/** Anchor next to a section heading: navigates to the section and copies its full URL. */
export function HeadingAnchor({ id, title }: { id: string; title: string }) {
  const { status, copy } = useCopy();
  const Icon = status === "copied" ? Check : status === "failed" ? X : Link2;

  return (
    <a
      href={`#${id}`}
      onClick={() => copy(`${window.location.origin}${window.location.pathname}#${id}`)}
      aria-label={`Copy link to "${title}"`}
      title={status === "copied" ? "Link copied" : status === "failed" ? "Couldn't copy the link" : "Copy link to this section"}
      className="inline-flex size-7 items-center justify-center rounded-md align-middle text-muted-foreground opacity-0 transition hover:bg-muted hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
    >
      <Icon
        className={status === "copied" ? "size-4 text-emerald-500" : status === "failed" ? "size-4 text-rose-500" : "size-4"}
        aria-hidden
      />
      <CopyAnnouncement status={status} copiedText="Link copied" />
    </a>
  );
}
