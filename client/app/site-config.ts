/**
 * Global settings for your documentation site.
 * Change these first; everything else lives in `site-data.tsx`.
 */
export type SiteConfig = {
  name: string;
  description: string;
  baseUrl: string;
  supportEmail: string;
  repoUrl?: string;
};

export const siteConfig: SiteConfig = {
  /** Shown in the sidebar, the mobile header and the browser tab. */
  name: "Acme API",
  description: "Reference documentation for the Acme REST API.",
  /** Prefixed to every endpoint path (shown and copied in full). */
  baseUrl: "https://api.example.com/v1",
  /** Used by "report an issue" links on endpoints that set `supportLink`. */
  supportEmail: "support@example.com",
  /** Optional link shown in the footer. Remove it to hide the link. */
  repoUrl: "https://github.com/LarsWalraevens/api-docs-template",
};
