"use client"

import { useEffect, useState } from "react"
import type { Route } from "next"
import { useRouter } from "next/navigation"
import {
  Compass,
  FileDown,
  FolderGit2,
  Keyboard,
  Mail,
  PenLine,
  SunMoon,
} from "lucide-react"
import { useTheme } from "next-themes"
import { toast } from "sonner"

import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/layout/site-header"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import type { NavigationItem, SearchDocument } from "@/lib/content/domain"
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts"
import { ShortcutsDialog } from "./shortcuts-dialog"

interface CommandPaletteProps {
  documents: SearchDocument[]
  navItems: NavigationItem[]
  email: string
}

/**
 * Global ⌘K palette + owner of all global shortcuts. The search index is a
 * few-KB server-provided prop (revalidated with content); cmdk's built-in
 * fuzzy scoring handles filtering client-side.
 */
export function CommandPalette({
  documents,
  navItems,
  email,
}: CommandPaletteProps) {
  const [open, setOpen] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()

  const toggleTheme = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark")

  useKeyboardShortcuts({
    onOpenPalette: () => setOpen((value) => !value),
    onToggleTheme: toggleTheme,
    onOpenHelp: () => setHelpOpen(true),
    onNavigate: (href) => router.push(href as Route),
  })

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, onOpen)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    router.push(href as Route)
  }

  const projects = documents.filter((doc) => doc.type === "project")
  const posts = documents.filter((doc) => doc.type === "post")

  return (
    <>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Command palette"
        description="Search pages, projects, and posts, or run an action"
      >
        <Command>
          <CommandInput placeholder="Search or jump to…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup heading="Navigation">
              {navItems.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`nav ${item.label}`}
                  onSelect={() => go(item.href)}
                >
                  <Compass />
                  {item.label}
                </CommandItem>
              ))}
            </CommandGroup>

            {projects.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading="Projects">
                  {projects.map((doc) => (
                    <CommandItem
                      key={doc.id}
                      value={`project ${doc.title} ${doc.keywords.join(" ")}`}
                      onSelect={() => go(doc.url)}
                    >
                      <FolderGit2 />
                      {doc.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}

            {posts.length > 0 && (
              <>
                <CommandSeparator />
                <CommandGroup heading="Writing">
                  {posts.map((doc) => (
                    <CommandItem
                      key={doc.id}
                      value={`post ${doc.title} ${doc.keywords.join(" ")}`}
                      onSelect={() => go(doc.url)}
                    >
                      <PenLine />
                      {doc.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </>
            )}

            <CommandSeparator />
            <CommandGroup heading="Actions">
              <CommandItem
                value="action toggle theme dark light mode"
                onSelect={() => {
                  toggleTheme()
                  setOpen(false)
                }}
              >
                <SunMoon />
                Toggle theme
              </CommandItem>
              <CommandItem
                value="action copy email address contact"
                onSelect={async () => {
                  await navigator.clipboard.writeText(email)
                  setOpen(false)
                  toast.success("Email copied to clipboard")
                }}
              >
                <Mail />
                Copy email address
              </CommandItem>
              <CommandItem
                value="action download resume cv"
                onSelect={() => {
                  setOpen(false)
                  window.location.assign("/resume")
                }}
              >
                <FileDown />
                Download résumé
              </CommandItem>
              <CommandItem
                value="action keyboard shortcuts help"
                onSelect={() => {
                  setOpen(false)
                  setHelpOpen(true)
                }}
              >
                <Keyboard />
                Keyboard shortcuts
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>

      <ShortcutsDialog open={helpOpen} onOpenChange={setHelpOpen} />
    </>
  )
}
