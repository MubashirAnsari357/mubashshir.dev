import { Fragment } from "react"

import type {
  InlineNode,
  RichText as RichTextType,
  RichTextBlock,
} from "@/lib/content/domain"
import { cn } from "@/lib/utils"
import { CodeBlock } from "./code-block"
import { ZoomableImage } from "./zoomable-image"

/**
 * Renders the CMS-agnostic RichText AST. Server component; the only client
 * children are copy buttons and image zoom dialogs.
 */

function InlineNodes({ nodes }: { nodes: InlineNode[] }) {
  return nodes.map((node, index) => {
    if (node.kind === "link") {
      return (
        <a
          key={index}
          href={node.href}
          target={node.external ? "_blank" : undefined}
          rel={node.external ? "noopener noreferrer" : undefined}
          className="text-foreground underline decoration-brand/50 underline-offset-4 transition-colors hover:decoration-brand"
        >
          <InlineNodes nodes={node.children} />
        </a>
      )
    }
    let element: React.ReactNode = node.text
    if (node.marks.includes("code")) {
      element = (
        <code className="rounded-md bg-secondary px-1.5 py-0.5 font-mono text-[0.875em]">
          {element}
        </code>
      )
    }
    if (node.marks.includes("strong")) element = <strong>{element}</strong>
    if (node.marks.includes("em")) element = <em>{element}</em>
    if (node.marks.includes("underline")) element = <u>{element}</u>
    if (node.marks.includes("strike")) element = <s>{element}</s>
    return <Fragment key={index}>{element}</Fragment>
  })
}

function HeadingAnchor({ id }: { id: string }) {
  return (
    <a
      href={`#${id}`}
      aria-label="Link to section"
      className="ml-2 text-brand no-underline opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
    >
      #
    </a>
  )
}

function Block({ block }: { block: RichTextBlock }) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p className="my-5 leading-[1.75]">
          <InlineNodes nodes={block.children} />
        </p>
      )
    case "heading": {
      const classes = {
        2: "mt-12 mb-4 text-2xl font-semibold tracking-tight",
        3: "mt-10 mb-3 text-xl font-semibold tracking-tight",
        4: "mt-8 mb-2 text-lg font-semibold",
      }[block.level]
      const Tag = `h${block.level}` as const
      return (
        <Tag
          id={block.id}
          className={cn("group scroll-mt-28 text-balance", classes)}
        >
          <InlineNodes nodes={block.children} />
          <HeadingAnchor id={block.id} />
        </Tag>
      )
    }
    case "blockquote":
      return (
        <blockquote className="my-6 border-l-2 border-brand/60 pl-5 text-muted-foreground italic">
          <InlineNodes nodes={block.children} />
        </blockquote>
      )
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul"
      return (
        <ListTag
          className={cn(
            "my-5 space-y-2 pl-5 leading-[1.75]",
            block.ordered ? "list-decimal" : "list-disc marker:text-brand"
          )}
        >
          {block.items.map((item, index) => (
            <li key={index}>
              <InlineNodes nodes={item} />
            </li>
          ))}
        </ListTag>
      )
    }
    case "code":
      return (
        <CodeBlock
          code={block.code}
          language={block.language}
          filename={block.filename}
        />
      )
    case "image":
      return <ZoomableImage image={block.image} caption={block.caption} />
    case "embed":
      if (block.provider === "youtube") {
        const id =
          block.url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)?.[1] ?? undefined
        if (id) {
          return (
            <div className="my-8 aspect-video overflow-hidden rounded-xl">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title={block.title ?? "Embedded video"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
                className="size-full border-0"
              />
            </div>
          )
        }
      }
      return (
        <div className="my-8">
          <video
            src={block.url}
            controls
            preload="none"
            className="w-full rounded-xl"
            title={block.title}
          />
        </div>
      )
    case "divider":
      return (
        <div aria-hidden className="my-10 flex justify-center gap-2">
          <span className="size-1 rounded-full bg-brand/60" />
          <span className="size-1 rounded-full bg-brand/60" />
          <span className="size-1 rounded-full bg-brand/60" />
        </div>
      )
    default:
      return null
  }
}

interface RichTextProps {
  content: RichTextType
  className?: string
}

export function RichText({ content, className }: RichTextProps) {
  return (
    <div className={cn("text-[1.0625rem]", className)}>
      {content.blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  )
}
