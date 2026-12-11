import type { Param, ParamLocation } from "@/lib/types";

const headings: Record<ParamLocation, string> = {
  path: "Path parameters",
  query: "Query parameters",
  header: "Headers",
  body: "Body parameters",
};
const order: ParamLocation[] = ["path", "query", "header", "body"];

export function Parameters({ params, heading: H = "h4" }: { params: Param[]; heading?: "h3" | "h4" }) {
  return (
    <>
      {order.map((loc) => {
        // Required first; otherwise keep the author's order (copy, never mutate the source).
        const list = params.filter((p) => p.in === loc).sort((a, b) => Number(!!b.required) - Number(!!a.required));
        if (!list.length) return null;
        return (
          <div key={loc} className="mt-8">
            <H className="border-b border-border pb-2 text-sm font-semibold">{headings[loc]}</H>
            <dl className="divide-y divide-border">
              {list.map((p) => (
                <div key={p.name} className="py-3.5">
                  <dt className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <code className="font-mono text-sm font-semibold">{p.name}</code>
                    <span className="font-mono text-xs text-muted-foreground">{p.type}</span>
                    {p.required ? (
                      <span className="text-xs font-medium text-rose-600 dark:text-rose-400">required</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">optional</span>
                    )}
                    {p.default !== undefined && (
                      <span className="text-xs text-muted-foreground">
                        default: <code className="font-mono text-foreground/80">{String(p.default)}</code>
                      </span>
                    )}
                  </dt>
                  <dd className="prose-docs mt-1 text-sm text-muted-foreground">{p.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        );
      })}
    </>
  );
}
