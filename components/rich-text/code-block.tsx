import { CopyButton } from "@/components/ds/copy-button"
import { highlightCode } from "@/lib/shiki"

interface CodeBlockProps {
  code: string
  language: string
  filename?: string
}

/** Server component — highlighting happens at render/build time. */
export async function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const html = await highlightCode(code, language)
  return (
    <figure className="my-8 overflow-hidden rounded-xl border border-border bg-card">
      <figcaption className="flex items-center justify-between border-b border-border py-1.5 pr-2 pl-4">
        <span className="font-mono text-xs text-muted-foreground">
          {filename ?? language}
        </span>
        <CopyButton value={code} label="Copy code" />
      </figcaption>
      <div
        className="overflow-x-auto text-sm leading-relaxed [&_pre]:p-4"
        // Trusted output of shiki over CMS text — no user input.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </figure>
  )
}
