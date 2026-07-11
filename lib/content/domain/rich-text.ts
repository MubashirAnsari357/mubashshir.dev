import type { Image } from "./image"

/**
 * CMS-agnostic rich text AST. Portable Text (Sanity), Lexical (Payload),
 * or any other rich-text format is normalized to this shape inside the
 * respective adapter — the UI renderer only ever sees these nodes.
 */

export type Mark = "strong" | "em" | "code" | "underline" | "strike"

export type InlineNode =
  | { kind: "text"; text: string; marks: Mark[] }
  | { kind: "link"; href: string; external: boolean; children: InlineNode[] }

export type RichTextBlock =
  | { kind: "paragraph"; children: InlineNode[] }
  | {
      kind: "heading"
      level: 2 | 3 | 4
      /** Slugified heading text — anchor target for TOC/deep links. */
      id: string
      children: InlineNode[]
    }
  | { kind: "blockquote"; children: InlineNode[] }
  | { kind: "list"; ordered: boolean; items: InlineNode[][] }
  | { kind: "code"; language: string; code: string; filename?: string }
  | { kind: "image"; image: Image; caption?: string }
  | {
      kind: "embed"
      provider: "youtube" | "generic"
      url: string
      title?: string
    }
  | { kind: "divider" }

export interface RichText {
  blocks: RichTextBlock[]
  /** Concatenated text content — search indexing and reading time. */
  plainText: string
  wordCount: number
}

export interface HeadingRef {
  level: number
  text: string
  id: string
}

export const emptyRichText: RichText = {
  blocks: [],
  plainText: "",
  wordCount: 0,
}
