"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { GO_ROUTES } from "@/hooks/use-keyboard-shortcuts"

const STATIC_SHORTCUTS: Array<{ keys: string[]; label: string }> = [
  { keys: ["⌘", "K"], label: "Open command palette" },
  { keys: ["/"], label: "Focus search (on list pages)" },
  { keys: ["d"], label: "Toggle theme" },
  { keys: ["?"], label: "Show this dialog" },
]

interface ShortcutsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ShortcutsDialog({ open, onOpenChange }: ShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Everything works without them — these are just faster.
          </DialogDescription>
        </DialogHeader>
        <ul className="mt-2 space-y-3">
          {STATIC_SHORTCUTS.map((shortcut) => (
            <li
              key={shortcut.label}
              className="flex items-center justify-between gap-4 text-sm"
            >
              <span className="text-muted-foreground">{shortcut.label}</span>
              <KbdGroup>
                {shortcut.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </KbdGroup>
            </li>
          ))}
          {Object.entries(GO_ROUTES).map(([key, route]) => (
            <li
              key={key}
              className="flex items-center justify-between gap-4 text-sm"
            >
              <span className="text-muted-foreground">Go to {route.label}</span>
              <KbdGroup>
                <Kbd>g</Kbd>
                <Kbd>{key}</Kbd>
              </KbdGroup>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  )
}
