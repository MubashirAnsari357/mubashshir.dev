"use client"

import { useEffect, useState } from "react"
import type { Route } from "next"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Search } from "lucide-react"

import { ThemeToggle } from "@/components/ds/theme-toggle"
import { Kbd } from "@/components/ui/kbd"
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { NavigationItem } from "@/lib/content/domain"
import { cn } from "@/lib/utils"

export const OPEN_COMMAND_PALETTE_EVENT = "open-command-palette"

interface SiteHeaderProps {
  items: NavigationItem[]
  siteName: string
}

/** Floating glass pill nav — compresses slightly after 80px of scroll. */
export function SiteHeader({ items, siteName }: SiteHeaderProps) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href)

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <div
        className={cn(
          "flex items-center gap-1 rounded-full border glass pr-2 pl-4 transition-[padding] duration-300",
          scrolled ? "py-1" : "py-1.5"
        )}
      >
        <Link
          href="/"
          className="mr-2 text-sm font-semibold tracking-tight"
          aria-label={`${siteName} — home`}
        >
          {siteName.split(" ")[0]?.toLowerCase()}
          <span className="text-brand">.</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href as Route}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm transition-colors",
                isActive(item.href)
                  ? "bg-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-1 flex items-center gap-1">
          <button
            type="button"
            aria-label="Open command palette"
            onClick={() =>
              window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))
            }
            className="hidden h-9 items-center gap-2 rounded-full px-3 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:flex"
          >
            <Search className="size-4" />
            <Kbd>⌘K</Kbd>
          </button>
          <ThemeToggle />

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:hidden"
            >
              <Menu className="size-4.5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <nav
                aria-label="Mobile"
                className="mt-10 flex flex-col gap-1 px-4"
              >
                {items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href as Route}
                    onClick={() => setSheetOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-accent text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
