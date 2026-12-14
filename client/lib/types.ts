import type { ReactNode } from "react";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS";

/** One code sample. `lang` is any language Shiki knows (json, bash, ts, csharp, python, ...). */
export type CodeSample = {
  /** Tab label. Use the same label across sections (e.g. "cURL") so readers' choice is remembered everywhere. */
  label: string;
  lang: string;
  code: string;
};

/** A card on the right-hand side. Multiple samples become tabs. */
export type CodeGroup = {
  title: string;
  samples: CodeSample[];
};

export type ParamLocation = "path" | "query" | "header" | "body";

export type Param = {
  name: string;
  in: ParamLocation;
  type: string;
  required?: boolean;
  default?: string | number | boolean;
  description: ReactNode;
};

export type StatusTone = "success" | "info" | "warning" | "error" | "neutral";

export type ResponseStatus = {
  status: number | string;
  /** Falls back to a generic description for well-known HTTP status codes. */
  description?: ReactNode;
  /** Overrides the colour derived from the status code (useful for custom codes). */
  tone?: StatusTone;
};

/** A free-form section, e.g. "Getting started" or "Authentication". */
export type Article = {
  kind: "article";
  /** Unique, URL-safe id. Used for the anchor link (#id). */
  id: string;
  title: string;
  content: ReactNode;
  code?: CodeGroup[];
};

/** A single API endpoint. */
export type Endpoint = {
  kind: "endpoint";
  id: string;
  title: string;
  method: HttpMethod;
  /** Path relative to `siteConfig.baseUrl`, e.g. "/users/{userId}". */
  path: string;
  description?: ReactNode;
  params?: Param[];
  responses?: ResponseStatus[];
  code?: CodeGroup[];
  /** Adds a "report an issue" mail link (to `siteConfig.supportEmail`) under the responses. */
  supportLink?: boolean;
};

/** A collapsible group in the sidebar containing articles and/or endpoints. */
export type Group = {
  kind: "group";
  id: string;
  title: string;
  items: (Article | Endpoint)[];
};

export type DocItem = Article | Endpoint | Group;
