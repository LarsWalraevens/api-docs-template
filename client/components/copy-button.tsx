"use client";

import { Check, Copy, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type CopyStatus = "idle" | "copied" | "failed";

/** Fallback for pages served over plain HTTP, where navigator.clipboard is unavailable. */
function legacyCopy(value: string) {
  const el = document.createElement("textarea");
  el.value = value;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  const ok = document.execCommand("copy");
  el.remove();
  return ok;
}

export function useCopy() {
  const [status, setStatus] = useState<CopyStatus>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const t = setTimeout(() => setStatus("idle"), 1500);
    return () => clearTimeout(t);
  }, [status]);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
    } catch {
      let ok = false;
      try {
        ok = legacyCopy(value);
      } catch {}
      setStatus(ok ? "copied" : "failed");
    }
  };

  return { status, copy };
}

/** Screen-reader announcement for a copy result. */
export function CopyAnnouncement({ status, copiedText = "Copied" }: { status: CopyStatus; copiedText?: string }) {
  return (
    <span className="sr-only" aria-live="polite">
      {status === "copied" ? copiedText : status === "failed" ? "Copy failed" : ""}
    </span>
  );
}

export function CopyButton({ value, label = "Copy", className }: { value: string; label?: string; className?: string }) {
  const { status, copy } = useCopy();
  const Icon = status === "copied" ? Check : status === "failed" ? X : Copy;

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={label}
      title={status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : label}
      className={cn(
        "inline-flex size-7 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-accent",
        className,
      )}
    >
      <Icon className={cn("size-3.5", status === "copied" && "text-emerald-500", status === "failed" && "text-rose-500")} aria-hidden />
      <CopyAnnouncement status={status} />
    </button>
  );
}
