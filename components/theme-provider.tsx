"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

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
