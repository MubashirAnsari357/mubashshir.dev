import { cacheLife } from "next/cache"
import { createHighlighter, type Highlighter } from "shiki"

const LANGS = [
  "typescript",
  "tsx",
  "javascript",
  "json",
  "bash",
  "css",
  "html",
  "python",
  "go",
  "sql",
  "yaml",
]

const THEMES = { light: "github-light-default", dark: "vesper" } as const

/** Module-cached highlighter — created once per server process. */
let highlighterPromise: Promise<Highlighter> | null = null

function getHighlighter() {
  highlighterPromise ??= createHighlighter({
    themes: Object.values(THEMES),
    langs: LANGS,
  })
  return highlighterPromise
}

/**
 * Dual-theme HTML for a code block; unknown languages fall back to text.
 * Cached ('use cache'): deterministic on its arguments, and shiki's internal
 * Date.now() calls would otherwise trip the Cache Components time guard.
 */
export async function highlightCode(code: string, language: string) {
  "use cache"
  cacheLife("max")
  const highlighter = await getHighlighter()
  const lang = highlighter.getLoadedLanguages().includes(language)
    ? language
    : "text"
  return highlighter.codeToHtml(code, { lang, themes: THEMES })
}
