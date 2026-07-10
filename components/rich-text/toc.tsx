"use client"

import { useEffect, useState } from "react"

import type { HeadingRef } from "@/lib/content/domain"
import { cn } from "@/lib/utils"

/**
 * Table of contents with IntersectionObserver scroll-spy. Rendered in a
 * sticky right rail ≥xl; hidden below (headings remain reachable via
 * in-article anchors).
 */
export function Toc({
  headings,
  className,
}: {
  headings: HeadingRef[]
  className?: string
}) {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: "-20% 0px -70% 0px" }
    )
    for (const heading of headings) {
      const el = document.getElementById(heading.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <nav aria-label="Table of contents" className={className}>
      <p className="mb-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
        On this page
      </p>
      <ul className="space-y-1 text-sm">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn(
                "relative block py-1 transition-colors",
                heading.level === 3 && "pl-4",
                activeId === heading.id
                  ? "text-brand before:absolute before:top-1/2 before:-left-3 before:h-4 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-brand"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
