import { siteConfig } from "@/app/site-config";
import type { ResponseStatus, StatusTone } from "@/lib/types";
import { cn } from "@/lib/utils";

const defaults: Record<string, string> = {
  "200": "Success. The response body contains the requested data.",
  "201": "Created. The response body contains the new resource.",
  "202": "Accepted. The request will be processed asynchronously.",
  "204": "Success. There is no response body.",
  "304": "Not modified. Use your cached copy.",
  "400": "Bad request. The request is malformed or a parameter is invalid.",
  "401": "Unauthorized. The API key is missing or invalid.",
  "403": "Forbidden. Your API key doesn't have access to this resource.",
  "404": "Not found. The resource doesn't exist.",
  "409": "Conflict. The request conflicts with the resource's current state.",
  "422": "Unprocessable. Validation failed; see the error details.",
  "429": "Too many requests. Slow down and retry after the indicated time.",
  "500": "Server error. Something went wrong on our side.",
  "502": "Bad gateway. A temporary upstream problem; retry shortly.",
  "503": "Service unavailable. We're temporarily down or overloaded; retry shortly.",
};

const toneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300",
  info: "bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300",
  warning: "bg-amber-500/10 text-amber-800 ring-amber-600/25 dark:text-amber-300",
  error: "bg-rose-500/10 text-rose-700 ring-rose-600/20 dark:text-rose-300",
  neutral: "bg-muted text-muted-foreground ring-border",
};

function toneFor(status: number | string): StatusTone {
  const n = Number(status);
  if (n >= 200 && n < 300) return "success";
  if (n >= 300 && n < 400) return "info";
  if (n >= 400 && n < 500) return "warning";
  if (n >= 500 && n < 600) return "error";
  return "neutral";
}

export function Responses({
  responses,
  supportFor,
  method,
  heading: H = "h4",
}: {
  responses: ResponseStatus[];
  supportFor?: string;
  method?: string;
  heading?: "h3" | "h4";
}) {
  const fallback = (status: number | string) =>
    method === "HEAD" && String(status) === "200" ? "Success. Only headers are returned; HEAD responses have no body." : defaults[String(status)];
  return (
    <div className="mt-8">
      <H className="border-b border-border pb-2 text-sm font-semibold">Responses</H>
      <ul className="divide-y divide-border">
        {responses.map((r) => (
          <li key={String(r.status)} className="flex items-start gap-3 py-3">
            <span
              className={cn(
                "mt-px inline-flex min-w-11 justify-center rounded px-1.5 py-0.5 font-mono text-xs font-semibold ring-1 ring-inset",
                toneStyles[r.tone ?? toneFor(r.status)],
              )}
            >
              {r.status}
            </span>
            <div className="prose-docs min-w-0 text-sm text-muted-foreground">{r.description ?? fallback(r.status) ?? "—"}</div>
          </li>
        ))}
      </ul>
      {supportFor && (
        <p className="mt-3 text-sm text-muted-foreground">
          Getting a response that isn&apos;t listed?{" "}
          <a
            className="font-medium text-accent underline-offset-2 hover:underline"
            href={`mailto:${siteConfig.supportEmail}?subject=${encodeURIComponent(`API docs issue: ${supportFor}`)}`}
          >
            Report an issue
          </a>
          .
        </p>
      )}
    </div>
  );
}
