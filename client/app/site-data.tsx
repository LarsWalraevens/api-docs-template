import { Callout } from "@/components/callout";
import { json } from "@/lib/snippets";
import type { CodeSample, DocItem } from "@/lib/types";
import { siteConfig } from "./site-config";

/**
 * ─── YOUR DOCUMENTATION LIVES HERE ───────────────────────────────────────────
 *
 * `docs` is an ordered list. Its order is the order of the sidebar and the page.
 * Each entry is one of:
 *
 *   { kind: "article",  id, title, content, code? }                 free-form section
 *   { kind: "endpoint", id, title, method, path, description?,
 *                       params?, responses?, code?, supportLink? }   one API endpoint
 *   { kind: "group",    id, title, items: [articles / endpoints] }   collapsible group
 *
 * - `id` must be unique and URL-safe; it becomes the link (#id).
 * - `content` / `description` take JSX: <p>, <ul>, <code>, <a>, <h3>/<h4> and <Callout> are styled for you.
 *   For sub-headings use <h3> in top-level sections and <h4> inside groups.
 * - `code` is a list of cards on the right. Several samples in one card become tabs.
 *   Use the same tab labels everywhere (e.g. "cURL", "JavaScript", "C#"): readers'
 *   choice is remembered across all cards. `lang` is any language Shiki supports.
 *
 * Hover any property in your editor to see its documentation (see lib/types.ts).
 */

const base = siteConfig.baseUrl;

/** Small helper so request samples stay consistent. Delete it if you prefer writing samples by hand. */
function requestSamples(method: string, path: string, body?: object): CodeSample[] {
  const url = base + path;
  const curlBody = body ? ` \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(body)}'` : "";
  const jsBody = body ? `,\n  body: JSON.stringify(${json(body).replace(/\n/g, "\n  ")}),` : "";
  const jsHeaders = body ? `\n    "Content-Type": "application/json",` : "";
  // DELETE returns 204 No Content, so there's no JSON to parse.
  const jsResult = method === "DELETE" ? `if (!res.ok) throw new Error(\`Request failed: \${res.status}\`);` : "const data = await res.json();";
  const csBody = body
    ? `\n    Content = JsonContent.Create(new\n    {\n${Object.entries(body)
        .map(([k, v]) => `        ${k} = ${JSON.stringify(v)},`)
        .join("\n")}\n    }),`
    : "";

  return [
    {
      label: "cURL",
      lang: "bash",
      code: `curl -X ${method} "${url}" \\\n  -H "Authorization: Bearer $API_KEY"${curlBody}`,
    },
    {
      label: "JavaScript",
      lang: "js",
      code: `const res = await fetch("${url}", {\n  method: "${method}",\n  headers: {\n    Authorization: \`Bearer \${process.env.API_KEY}\`,${jsHeaders}\n  }${jsBody}\n});\n${jsResult}`,
    },
    {
      label: "C#",
      lang: "csharp",
      code: `using var client = new HttpClient();\nclient.DefaultRequestHeaders.Authorization =\n    new AuthenticationHeaderValue("Bearer", apiKey);\n\nvar request = new HttpRequestMessage(HttpMethod.${method[0] + method.slice(1).toLowerCase()}, "${url}")\n{${csBody}\n};\nvar response = await client.SendAsync(request);`,
    },
  ];
}

const applicant = {
  id: "app_8f2k1",
  email: "jane@example.com",
  name: "Jane Doe",
  language: "EN",
  createdAt: "2026-03-14T09:21:00Z",
};

export const docs: DocItem[] = [
  {
    kind: "article",
    id: "getting-started",
    title: "Getting started",
    content: (
      <>
        <Callout title="This is a demo of api-docs-template">
          Replace this content in <code>app/site-data.tsx</code> and your settings in <code>app/site-config.ts</code>. Get the
          template on <a href="https://github.com/LarsWalraevens/api-docs-template">GitHub</a>.
        </Callout>
        <p>
          The Acme API lets your application manage applicants and connect them to your company. It&apos;s a REST API with
          predictable, resource-oriented URLs. It accepts and returns JSON and uses standard HTTP status codes.
        </p>
        <h3>Base URL</h3>
        <p>
          All endpoints are relative to <code>{base}</code>.
        </p>
        <h3>Feedback</h3>
        <p>
          We want integrating with our API to be seamless. If you have questions, comments or ideas, contact{" "}
          <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.
        </p>
      </>
    ),
    code: [{ title: "Base URL", samples: [{ label: "URL", lang: "text", code: base }] }],
  },
  {
    kind: "article",
    id: "authentication",
    title: "Authentication",
    content: (
      <>
        <p>
          Authenticate by sending your API key as a bearer token in the <code>Authorization</code> header of every request.
          You can create and revoke keys in your dashboard.
        </p>
        <Callout tone="warning" title="Keep your keys secret">
          Never expose an API key in client-side code or a public repository. Make API calls from your server.
        </Callout>
        <p>
          Requests without a valid key return <code>401 Unauthorized</code>. Each key is limited to 100 requests per minute;
          above that you&apos;ll get <code>429 Too Many Requests</code>.
        </p>
      </>
    ),
    code: [{ title: "Authenticated request", samples: requestSamples("GET", "/applicants") }],
  },
  {
    kind: "article",
    id: "errors",
    title: "Errors",
    content: (
      <>
        <p>
          The API uses conventional HTTP status codes: <code>2xx</code> means success, <code>4xx</code> means a problem with
          the request, and <code>5xx</code> means something went wrong on our side.
        </p>
        <p>Error responses always have the same shape:</p>
        <ul>
          <li>
            <code>error.code</code>: a stable, machine-readable error code.
          </li>
          <li>
            <code>error.message</code>: a human-readable explanation.
          </li>
          <li>
            <code>error.details</code>: optional per-field validation errors.
          </li>
        </ul>
      </>
    ),
    code: [
      {
        title: "Error response",
        samples: [
          {
            label: "422",
            lang: "json",
            code: json({
              error: {
                code: "validation_failed",
                message: "One or more parameters are invalid.",
                details: [{ field: "email", message: "Must be a valid email address." }],
              },
            }),
          },
        ],
      },
    ],
  },
  {
    kind: "group",
    id: "applicants",
    title: "Applicants",
    items: [
      {
        kind: "endpoint",
        id: "list-applicants",
        title: "List applicants",
        method: "GET",
        path: "/applicants",
        description: <p>Returns a paginated list of applicants connected to your company, newest first.</p>,
        params: [
          { name: "page", in: "query", type: "integer", default: "1", description: "Page number to return." },
          { name: "limit", in: "query", type: "integer", default: "20", description: "Items per page, between 1 and 100." },
          { name: "email", in: "query", type: "string", description: "Only return the applicant with this exact email." },
        ],
        responses: [{ status: 200 }, { status: 401 }, { status: 429 }],
        code: [
          { title: "Request", samples: requestSamples("GET", "/applicants?page=1&limit=20") },
          { title: "Response", samples: [{ label: "200", lang: "json", code: json({ data: [applicant], page: 1, total: 1 }) }] },
        ],
      },
      {
        kind: "endpoint",
        id: "get-applicant",
        title: "Retrieve an applicant",
        method: "GET",
        path: "/applicants/{applicantId}",
        description: <p>Returns a single applicant by id.</p>,
        params: [{ name: "applicantId", in: "path", type: "string", required: true, description: "The applicant's id." }],
        responses: [{ status: 200 }, { status: 401 }, { status: 404 }],
        code: [
          { title: "Request", samples: requestSamples("GET", "/applicants/app_8f2k1") },
          { title: "Response", samples: [{ label: "200", lang: "json", code: json(applicant) }] },
        ],
      },
      {
        kind: "endpoint",
        id: "connect-applicant",
        title: "Connect applicant email",
        method: "POST",
        path: "/keys/{keyId}/invite/applicant",
        description: (
          <p>
            Connects an applicant to your company. If the applicant is already connected, your company is marked for that
            applicant and the existing record is returned.
          </p>
        ),
        params: [
          { name: "keyId", in: "path", type: "string", required: true, description: "The id of your API key." },
          { name: "email", in: "body", type: "string", required: true, description: "The applicant's email address." },
          {
            name: "language",
            in: "body",
            type: "string",
            default: "EN",
            description: (
              <>
                Two-letter ISO code of the applicant&apos;s language. One of <code>EN</code>, <code>NL</code>,{" "}
                <code>FR</code>.
              </>
            ),
          },
        ],
        responses: [
          { status: 201 },
          { status: 200, description: "The applicant was already connected. The existing record is returned." },
          { status: 401 },
          { status: 422 },
          { status: 429 },
        ],
        supportLink: true,
        code: [
          {
            title: "Request",
            samples: requestSamples("POST", "/keys/key_123/invite/applicant", { email: "jane@example.com", language: "EN" }),
          },
          {
            title: "Response",
            samples: [
              { label: "201", lang: "json", code: json(applicant) },
              {
                label: "422",
                lang: "json",
                code: json({ error: { code: "validation_failed", message: "email is required." } }),
              },
            ],
          },
        ],
      },
      {
        kind: "endpoint",
        id: "update-applicant",
        title: "Update an applicant",
        method: "PATCH",
        path: "/applicants/{applicantId}",
        description: <p>Updates the given fields of an applicant. Fields you leave out are not changed.</p>,
        params: [
          { name: "applicantId", in: "path", type: "string", required: true, description: "The applicant's id." },
          { name: "name", in: "body", type: "string", description: "The applicant's full name." },
          { name: "language", in: "body", type: "string", description: "Two-letter ISO language code." },
        ],
        responses: [{ status: 200 }, { status: 404 }, { status: 422 }],
        code: [
          { title: "Request", samples: requestSamples("PATCH", "/applicants/app_8f2k1", { language: "NL" }) },
          { title: "Response", samples: [{ label: "200", lang: "json", code: json({ ...applicant, language: "NL" }) }] },
        ],
      },
      {
        kind: "endpoint",
        id: "delete-applicant",
        title: "Disconnect an applicant",
        method: "DELETE",
        path: "/applicants/{applicantId}",
        description: (
          <p>
            Disconnects the applicant from your company. The applicant&apos;s account itself is not deleted. This can&apos;t
            be undone.
          </p>
        ),
        params: [{ name: "applicantId", in: "path", type: "string", required: true, description: "The applicant's id." }],
        responses: [{ status: 204 }, { status: 404 }],
        code: [{ title: "Request", samples: requestSamples("DELETE", "/applicants/app_8f2k1") }],
      },
    ],
  },
];
