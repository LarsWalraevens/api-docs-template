import { DocSection, GroupSection } from "@/components/doc-section";
import { Sidebar } from "@/components/sidebar";
import { buildNav } from "@/lib/nav";
import { siteConfig } from "./site-config";
import { docs } from "./site-data";

export default function Home() {
  return (
    <>
      <Sidebar nav={buildNav(docs)} siteName={siteConfig.name} />
      <div className="pt-14 lg:pt-0 lg:pl-64">
        <main id="content" className="relative">
          <h1 className="sr-only">{siteConfig.name} documentation</h1>
          {/* The dark code column behind every section on wide screens */}
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/2 bg-code xl:block" />
          {docs.map((item) =>
            item.kind === "group" ? <GroupSection key={item.id} group={item} /> : <DocSection key={item.id} item={item} />,
          )}
        </main>
        <footer className="relative grid xl:grid-cols-2">
          <p className="px-5 py-10 text-sm text-muted-foreground sm:px-10 xl:px-12">
            Questions? Contact{" "}
            <a className="font-medium text-accent hover:underline" href={`mailto:${siteConfig.supportEmail}`}>
              {siteConfig.supportEmail}
            </a>
            .
            {siteConfig.repoUrl && (
              <>
                {" "}
                Built with{" "}
                <a className="font-medium text-accent hover:underline" href={siteConfig.repoUrl}>
                  api-docs-template
                </a>
                .
              </>
            )}
          </p>
          <div aria-hidden className="hidden bg-code xl:block" />
        </footer>
      </div>
    </>
  );
}
