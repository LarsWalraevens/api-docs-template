import { Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Highlighted note for use inside `site-data.tsx` content. */
export function Callout({ tone = "info", title, children }: { tone?: "info" | "warning"; title?: string; children: ReactNode }) {
  const Icon = tone === "warning" ? TriangleAlert : Info;
  return (
    <div
      className={cn(
        "not-prose my-6 flex gap-3 rounded-lg border p-4 text-sm",
        tone === "warning"
          ? "border-amber-500/30 bg-amber-500/10 text-amber-900 dark:text-amber-100"
          : "border-accent/25 bg-accent/[0.07] text-foreground",
      )}
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", tone === "warning" ? "text-amber-600 dark:text-amber-400" : "text-accent")} aria-hidden />
      <div className="min-w-0 space-y-1 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2">
        {title && <p className="font-semibold">{title}</p>}
        <div className="text-foreground/80 dark:text-inherit">{children}</div>
      </div>
    </div>
  );
}
