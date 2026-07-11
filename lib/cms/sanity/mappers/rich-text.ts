import type {
  HeadingRef,
  InlineNode,
  Mark,
  RichText,
  RichTextBlock,
} from "@/lib/content/domain"
import { emptyRichText } from "@/lib/content/domain"
import { slugify } from "@/lib/slug"
import { mapImage, type RawSanityImage } from "./image"

/**
 * Portable Text → domain RichText AST. This is the CMS boundary for rich
 * content: nothing Portable-Text-shaped survives past this function.
 */

interface PtSpan {
  _type: "span"
  text?: string
  marks?: string[]
}

interface PtMarkDef {
  _key: string
  _type: string
  href?: string
  blank?: boolean
}

interface PtBlock {
  _type: "block"
  style?: string
  listItem?: string
  level?: number
  children?: PtSpan[]
  markDefs?: PtMarkDef[]
}

interface PtCode {
  _type: "code"
  language?: string
  code?: string
  filename?: string
}

interface PtVideo {
  _type: "videoEmbed"
  url?: string
  title?: string
}

type PtNode =
  | PtBlock
  | PtCode
  | PtVideo
  | (RawSanityImage & { _type: "customImage" | "image" })
  | { _type: "divider" }
  | { _type: string }

const MARK_MAP: Record<string, Mark> = {
  strong: "strong",
  em: "em",
  code: "code",
  underline: "underline",
  "strike-through": "strike",
}

/** Sanity code-input values → shiki language ids. */
const LANGUAGE_MAP: Record<string, string> = {
  golang: "go",
}

function mapSpans(block: PtBlock): InlineNode[] {
  const markDefs = block.markDefs ?? []
  return (block.children ?? [])
    .filter((child) => child._type === "span" && (child.text ?? "") !== "")
    .map((span) => {
      const rawMarks = span.marks ?? []
      const marks = rawMarks
        .map((m) => MARK_MAP[m])
        .filter((m): m is Mark => Boolean(m))
      const linkDef = markDefs.find(
        (def) => def._type === "link" && rawMarks.includes(def._key)
      )
      const textNode: InlineNode = {
        kind: "text",
        text: span.text ?? "",
        marks,
      }
      if (linkDef?.href) {
        return {
          kind: "link",
          href: linkDef.href,
          external: linkDef.blank ?? /^https?:\/\//.test(linkDef.href),
          children: [textNode],
        } satisfies InlineNode
      }
      return textNode
    })
}

function plainTextOf(children: InlineNode[]): string {
  return children
    .map((node) =>
      node.kind === "text" ? node.text : plainTextOf(node.children)
    )
    .join("")
}

export function mapRichText(nodes: PtNode[] | null | undefined): RichText {
  if (!nodes?.length) return emptyRichText

  const blocks: RichTextBlock[] = []
  const usedIds = new Map<string, number>()
  const textParts: string[] = []

  const uniqueId = (text: string) => {
    const base = slugify(text) || "section"
    const count = usedIds.get(base) ?? 0
    usedIds.set(base, count + 1)
    return count === 0 ? base : `${base}-${count}`
  }

  for (const node of nodes) {
    switch (node._type) {
      case "block": {
        const block = node as PtBlock
        const children = mapSpans(block)
        const text = plainTextOf(children)
        if (text) textParts.push(text)

        if (block.listItem) {
          const last = blocks[blocks.length - 1]
          const ordered = block.listItem === "number"
          if (last?.kind === "list" && last.ordered === ordered) {
            last.items.push(children)
          } else {
            blocks.push({ kind: "list", ordered, items: [children] })
          }
          break
        }

        const style = block.style ?? "normal"
        if (style === "h2" || style === "h3" || style === "h4") {
          blocks.push({
            kind: "heading",
            level: Number(style.slice(1)) as 2 | 3 | 4,
            id: uniqueId(text),
            children,
          })
        } else if (style === "blockquote") {
          blocks.push({ kind: "blockquote", children })
        } else {
          if (children.length === 0) break // skip empty paragraphs
          blocks.push({ kind: "paragraph", children })
        }
        break
      }
      case "code": {
        const code = node as PtCode
        if (!code.code) break
        const language = code.language ?? "text"
        blocks.push({
          kind: "code",
          language: LANGUAGE_MAP[language] ?? language,
          code: code.code,
          filename: code.filename ?? undefined,
        })
        break
      }
      case "customImage":
      case "image": {
        const image = mapImage(node as RawSanityImage)
        if (image) {
          blocks.push({ kind: "image", image, caption: image.caption })
        }
        break
      }
      case "videoEmbed": {
        const video = node as PtVideo
        if (!video.url) break
        blocks.push({
          kind: "embed",
          provider: /youtube\.com|youtu\.be/.test(video.url)
            ? "youtube"
            : "generic",
          url: video.url,
          title: video.title ?? undefined,
        })
        break
      }
      case "divider": {
        blocks.push({ kind: "divider" })
        break
      }
      default:
        break
    }
  }

  const plainText = textParts.join("\n")
  return {
    blocks,
    plainText,
    wordCount: plainText.split(/\s+/).filter(Boolean).length,
  }
}

export function extractHeadings(richText: RichText): HeadingRef[] {
  return richText.blocks
    .filter(
      (block): block is Extract<RichTextBlock, { kind: "heading" }> =>
        block.kind === "heading" && block.level <= 3
    )
    .map((block) => ({
      level: block.level,
      text: plainTextOf(block.children),
      id: block.id,
    }))
}
