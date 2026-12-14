# API Docs Template

A clean, single-page API reference you fill in from one typed file. Built with Next.js, Tailwind CSS and TypeScript.

Live example: https://api-docs-template.vercel.app/

## Features

- **One file to edit.** Your whole site (sidebar and page) comes from `client/app/site-data.tsx`. It's typed, so your editor autocompletes fields and catches mistakes.
- **Explanation left, code right.** Every section pairs prose, parameters and responses with code samples, stacked on small screens.
- **Code samples that work.** Syntax highlighting is done at build time with [Shiki](https://shiki.style), so no highlighting JavaScript ships to the browser. Multiple languages become tabs, and readers' language choice (e.g. cURL) is remembered across the page.
- **Endpoint basics built in.** Method badges for every HTTP method, a copyable full URL, path/query/header/body parameters, and response status codes coloured by class.
- **Easy to navigate.** The sidebar highlights where you are, can be filtered (press <kbd>/</kbd>), and every heading has a copyable deep link.
- **Dark mode, mobile and keyboard support.**
- **Fully static.** `npm run build` exports plain HTML, CSS and JS to `client/out/`. Host it anywhere: Vercel, Netlify, GitHub Pages, S3, nginx. Serving from a sub-folder (like a GitHub Pages project site)? Set `basePath` in `client/next.config.ts`.

## Quick start

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/LarsWalraevens/api-docs-template.git
cd api-docs-template/client
npm install
npm run dev
```

Open http://localhost:3000.

## Writing your docs

1. **Settings:** set your API name, base URL and support email in `client/app/site-config.ts`.
2. **Content:** edit the `docs` array in `client/app/site-data.tsx`. Its order is the order of the sidebar and the page. There are three kinds of entries:

```tsx
{ kind: "article", id: "authentication", title: "Authentication", content: <p>…</p>, code: [...] }

{
  kind: "endpoint", id: "get-user", title: "Retrieve a user",
  method: "GET", path: "/users/{userId}",
  description: <p>Returns a single user.</p>,
  params: [{ name: "userId", in: "path", type: "string", required: true, description: "The user's id." }],
  responses: [{ status: 200 }, { status: 404 }],
  code: [
    { title: "Request", samples: [
      { label: "cURL", lang: "bash", code: "curl https://api.example.com/v1/users/123" },
      { label: "JavaScript", lang: "js", code: `await fetch("…")` },
    ] },
    { title: "Response", samples: [{ label: "200", lang: "json", code: json({ id: "123" }) }] },
  ],
}

{ kind: "group", id: "users", title: "Users", items: [/* articles and endpoints */] }
```

- `id` must be unique and URL-safe; it becomes the section's link (`#get-user`). The build fails with a clear message if two ids clash.
- `content` and `description` accept JSX. `<p>`, `<ul>`, `<code>`, `<a>`, `<h3>` and `<h4>` are styled for you (use `<h3>` for sub-headings in top-level sections, `<h4>` inside groups), and `<Callout>` adds an info or warning box.
- Responses with a standard status code get a default description; pass `description` to override it, or `tone` to colour a custom code.
- All field types are documented in `client/lib/types.ts`. Hover a field in your editor to read them.

## Customizing

- **Colours and fonts:** the theme tokens at the top of `client/app/globals.css` control the whole site, in light and dark mode.
- **Logo:** replace the `Logo` component in `client/components/sidebar.tsx`.
- **Code theme:** change `THEME` in `client/lib/highlight.ts` to any [Shiki theme](https://shiki.style/themes).

## Scripts

Run these from `client/`:

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `out/` |
| `npm run preview` | Serve `out/` locally to check the build |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Check types |

## License

[MIT](LICENSE)
