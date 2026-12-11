import "server-only";
import { codeToHtml } from "shiki";

const THEME = "github-dark-default";

/** Highlights code at build/render time on the server. Unknown languages fall back to plain text. */
export async function highlight(code: string, lang: string): Promise<string> {
  try {
    return await codeToHtml(code, { lang, theme: THEME });
  } catch {
    return codeToHtml(code, { lang: "text", theme: THEME });
  }
}
