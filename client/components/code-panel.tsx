import { highlight } from "@/lib/highlight";
import type { CodeGroup } from "@/lib/types";
import { CodeTabs } from "./code-tabs";

/** Highlights every sample on the server, then hands plain HTML to the interactive tabs. */
export async function CodePanel({ group }: { group: CodeGroup }) {
  if (group.samples.length === 0) return null;
  const samples = await Promise.all(
    group.samples.map(async (s) => ({ label: s.label, code: s.code, html: await highlight(s.code, s.lang) })),
  );
  return <CodeTabs title={group.title} samples={samples} />;
}
