"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"

import type { NavigationItem, SearchDocument } from "@/lib/content/domain"

const CommandPalette = dynamic(
  () => import("./command-palette").then((mod) => mod.CommandPalette),
  { ssr: false }
)

interface LazyCommandPaletteProps {
  documents: SearchDocument[]
  navItems: NavigationItem[]
  email: string
}

/**
 * Defers the palette (cmdk + dialog + shortcuts) until the browser is idle
 * so it never competes with LCP. Mounted well before anyone can press ⌘K.
 */
export function LazyCommandPalette(props: LazyCommandPaletteProps) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(() => setReady(true), { timeout: 2000 })
      return () => cancelIdleCallback(id)
    }
    const id = setTimeout(() => setReady(true), 1500)
    return () => clearTimeout(id)
  }, [])

  return ready ? <CommandPalette {...props} /> : null
}
