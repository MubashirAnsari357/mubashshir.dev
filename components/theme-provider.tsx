"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

// React 19 dev-only false positive: next-themes renders an inline <script>
// for no-flash theme init. It executes from the SSR HTML as intended; the
// client render is a deliberate no-op, but React 19 logs an error for any
// <script> rendered in a component. Filter that one message in dev.
// See https://github.com/pacocoursey/next-themes/issues/385
if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  const originalError = console.error
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes(
        "Encountered a script tag while rendering React component"
      )
    ) {
      return
    }
    originalError(...args)
  }
}

// The `d` theme hotkey lives in hooks/use-keyboard-shortcuts.ts (wired via
// the command palette) so the site has a single global keydown listener.
function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}

export { ThemeProvider }
