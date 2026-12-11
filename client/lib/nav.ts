import type { DocItem, HttpMethod } from "./types";

export type NavLink = { id: string; title: string; method?: HttpMethod };
export type NavEntry =
  | { type: "link"; link: NavLink }
  | { type: "group"; id: string; title: string; items: NavLink[] };

const toLink = (item: { id: string; title: string; kind: string; method?: HttpMethod }): NavLink =>
  item.kind === "endpoint" ? { id: item.id, title: item.title, method: item.method } : { id: item.id, title: item.title };

/** Builds the (serializable) sidebar structure from the docs, in array order. */
export function buildNav(docs: DocItem[]): NavEntry[] {
  assertUniqueIds(docs);
  return docs.map((item) =>
    item.kind === "group"
      ? { type: "group", id: item.id, title: item.title, items: item.items.map(toLink) }
      : { type: "link", link: toLink(item) },
  );
}

/** Ids used by the page itself. */
const RESERVED_IDS = new Set(["content"]);

/** Catches authoring mistakes at build time with a readable message. */
function assertUniqueIds(docs: DocItem[]) {
  const seen = new Set<string>();
  const all = docs.flatMap((item) => (item.kind === "group" ? [item, ...item.items] : [item]));
  for (const item of all) {
    const { id } = item;
    if (!/^[a-z0-9][a-z0-9-_]*$/i.test(id)) throw new Error(`site-data: id "${id}" must be URL-safe (letters, digits, - and _).`);
    if (RESERVED_IDS.has(id)) throw new Error(`site-data: id "${id}" is reserved by the page. Pick another id.`);
    if (seen.has(id)) throw new Error(`site-data: duplicate id "${id}". Every section needs a unique id.`);
    seen.add(id);

    if (item.kind === "group") continue;
    for (const group of item.code ?? []) {
      const labels = group.samples.map((s) => s.label);
      const dup = labels.find((l, i) => labels.indexOf(l) !== i);
      if (dup) throw new Error(`site-data: "${id}" has two samples labelled "${dup}" in the "${group.title}" card. Tab labels must be unique.`);
    }
  }
}
