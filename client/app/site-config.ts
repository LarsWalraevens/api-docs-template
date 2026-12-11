/**
 * Global settings for your documentation site.
 * Change these first; everything else lives in `site-data.tsx`.
 */
export const siteConfig = {
  /** Shown in the sidebar, the mobile header and the browser tab. */
  name: "Acme API",
  description: "Reference documentation for the Acme REST API.",
  /** Prefixed to every endpoint path (shown and copied in full). */
  baseUrl: "https://api.example.com/v1",
  /** Used by "report an issue" links on endpoints that set `supportLink`. */
  supportEmail: "support@example.com",
  /** Optional link shown in the footer. Set to undefined to hide. */
  repoUrl: "https://github.com/LarsWalraevens/api-docs-template" as string | undefined,
};
