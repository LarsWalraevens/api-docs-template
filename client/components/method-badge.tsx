import type { HttpMethod } from "@/lib/types";
import { cn } from "@/lib/utils";

const styles: Record<HttpMethod, string> = {
  GET: "bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300 dark:ring-sky-400/30",
  POST: "bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300 dark:ring-emerald-400/30",
  PUT: "bg-amber-500/10 text-amber-700 ring-amber-600/20 dark:text-amber-300 dark:ring-amber-400/30",
  PATCH: "bg-violet-500/10 text-violet-700 ring-violet-600/20 dark:text-violet-300 dark:ring-violet-400/30",
  DELETE: "bg-rose-500/10 text-rose-700 ring-rose-600/20 dark:text-rose-300 dark:ring-rose-400/30",
  HEAD: "bg-slate-500/10 text-slate-700 ring-slate-600/20 dark:text-slate-300 dark:ring-slate-400/30",
  OPTIONS: "bg-slate-500/10 text-slate-700 ring-slate-600/20 dark:text-slate-300 dark:ring-slate-400/30",
};

export function MethodBadge({ method, size = "md" }: { method: HttpMethod; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded font-mono font-semibold ring-1 ring-inset",
        size === "sm" ? "px-1 py-px text-[0.625rem]" : "px-1.5 py-0.5 text-xs",
        styles[method],
      )}
    >
      {method}
    </span>
  );
}
