"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

/** Mouse-wheel scroll hint; fades out after the first scroll. */
export function ScrollCue() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      aria-hidden
      className={cn(
        "absolute bottom-8 left-1/2 hidden -translate-x-1/2 transition-opacity duration-500 md:block",
        hidden && "opacity-0"
      )}
    >
      <div className="flex h-9 w-5.5 items-start justify-center rounded-full border border-muted-foreground/40 p-1.5">
        <div className="h-2 w-1 animate-bounce rounded-full bg-muted-foreground/60" />
      </div>
    </div>
  )
}
