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
      </div>
    </>
  );
}
