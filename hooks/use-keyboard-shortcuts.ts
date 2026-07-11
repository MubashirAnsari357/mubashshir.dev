"use client"

import { useEffect, useRef } from "react"

export function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

/** `g` then one of these → navigate. */
export const GO_ROUTES: Record<string, { href: string; label: string }> = {
  h: { href: "/", label: "Home" },
  p: { href: "/projects", label: "Projects" },
  b: { href: "/blog", label: "Blog" },
  a: { href: "/about", label: "About" },
  c: { href: "/contact", label: "Contact" },
}

const CHORD_WINDOW_MS = 600

interface ShortcutHandlers {
  onOpenPalette: () => void
  onToggleTheme: () => void
  onOpenHelp: () => void
  onNavigate: (href: string) => void
}

/**
 * The site's single global keydown listener: ⌘K palette, `d` theme,
 * `g`+key go-to chords, `?` help. Every shortcut has a visible clickable
 * equivalent — these are conveniences only.
 */
export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  const handlersRef = useRef(handlers)
  useEffect(() => {
    handlersRef.current = handlers
  })

  useEffect(() => {
    let chordTimeout: ReturnType<typeof setTimeout> | undefined
    let chordPending = false

    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) return

      // ⌘K / Ctrl+K works even while typing.
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        handlersRef.current.onOpenPalette()
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) return
      if (isTypingTarget(event.target)) return

      const key = event.key

      if (chordPending) {
        chordPending = false
        clearTimeout(chordTimeout)
        const route = GO_ROUTES[key.toLowerCase()]
        if (route) {
          event.preventDefault()
          handlersRef.current.onNavigate(route.href)
        }
        return
      }

      switch (key.toLowerCase()) {
        case "d":
          if (key === "d") handlersRef.current.onToggleTheme()
          break
        case "?":
          handlersRef.current.onOpenHelp()
          break
        case "g":
          chordPending = true
          chordTimeout = setTimeout(() => {
            chordPending = false
          }, CHORD_WINDOW_MS)
          break
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      clearTimeout(chordTimeout)
    }
  }, [])
}
