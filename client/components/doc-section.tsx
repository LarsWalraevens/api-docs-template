import { siteConfig } from "@/app/site-config";
import type { Article, Endpoint, Group } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CodePanel } from "./code-panel";
import { CopyButton } from "./copy-button";
import { HeadingAnchor } from "./heading-anchor";
import { MethodBadge } from "./method-badge";
import { Parameters } from "./parameters";
import { Responses } from "./responses";

type HeadingLevel = "h2" | "h3";
const subLevel = { h2: "h3", h3: "h4" } as const;

/** One documentation section: explanation on the left, code on the right (stacked on small screens). */
export function DocSection({ item, level = "h2" }: { item: Article | Endpoint; level?: HeadingLevel }) {
  const Heading = level;
  const hasCode = !!item.code?.some((g) => g.samples.length > 0);

  return (
    <section id={item.id} aria-label={item.title} className="relative grid scroll-mt-20 lg:scroll-mt-4 xl:grid-cols-2">
      <div
        className={cn(
          "min-w-0 px-5 pt-12 sm:px-10 xl:border-b xl:border-border xl:px-12 xl:pb-14",
          hasCode ? "pb-8" : "border-b border-border pb-12",
        )}
      >
        {/* The anchor sits next to (not inside) the heading, so the heading's accessible name is just the title. */}
        <div className="group flex items-center gap-2">
          <Heading className="text-2xl font-semibold tracking-tight text-balance">{item.title}</Heading>
          <HeadingAnchor id={item.id} title={item.title} />
        </div>

        {item.kind === "endpoint" ? (
          <EndpointBody endpoint={item} subheading={subLevel[level]} />
        ) : (
          <div className="prose-docs mt-4">{item.content}</div>
        )}
      </div>

      {hasCode && (
        <div className="min-w-0 space-y-6 border-b border-border px-5 pb-12 sm:px-10 xl:border-code-border xl:px-8 xl:pt-12 xl:pb-14">
          {item.code?.map((g, i) => <CodePanel key={i} group={g} />)}
        </div>
      )}
      {!hasCode && <div aria-hidden className="hidden border-b border-code-border xl:block" />}
    </section>
  );
}

function EndpointBody({ endpoint: e, subheading }: { endpoint: Endpoint; subheading: "h3" | "h4" }) {
  return (
    <>
      <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-muted/50 py-1.5 pr-1.5 pl-2.5">
        <MethodBadge method={e.method} />
        <code className="min-w-0 flex-1 truncate font-mono text-sm" title={siteConfig.baseUrl + e.path}>
          <span className="text-muted-foreground max-sm:hidden">{siteConfig.baseUrl}</span>
          {e.path}
        </code>
        <CopyButton value={siteConfig.baseUrl + e.path} label="Copy URL" className="text-muted-foreground hover:bg-muted hover:text-foreground" />
      </div>
      {e.description && <div className="prose-docs mt-5">{e.description}</div>}
      {e.params && e.params.length > 0 && <Parameters params={e.params} heading={subheading} />}
      {e.responses && e.responses.length > 0 && (
        <Responses responses={e.responses} heading={subheading} supportFor={e.supportLink ? e.title : undefined} />
      )}
    </>
  );
}

export function GroupSection({ group }: { group: Group }) {
  return (
    <>
      <div id={group.id} className="relative grid scroll-mt-20 lg:scroll-mt-4 xl:grid-cols-2">
        <div className="px-5 pt-16 sm:px-10 xl:px-12">
          <h2 className="text-3xl font-semibold tracking-tight">{group.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {group.items.length} {group.items.length === 1 ? "section" : "sections"}
          </p>
        </div>
      </div>
      {group.items.map((item) => (
        <DocSection key={item.id} item={item} level="h3" />
      ))}
    </>
  );
}
