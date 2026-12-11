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

function assertUniqueIds(docs: DocItem[]) {
  const seen = new Set<string>();
  const all = docs.flatMap((item) => (item.kind === "group" ? [item, ...item.items] : [item]));
  for (const { id } of all) {
    if (!/^[a-z0-9][a-z0-9-_]*$/i.test(id)) throw new Error(`site-data: id "${id}" must be URL-safe (letters, digits, - and _).`);
    if (seen.has(id)) throw new Error(`site-data: duplicate id "${id}". Every section needs a unique id.`);
    seen.add(id);
  }
}
