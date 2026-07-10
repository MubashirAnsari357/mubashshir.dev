"use client"

import { cn } from "@/lib/utils"

interface GlowCardProps {
  children: React.ReactNode
  className?: string
}

/**
 * Premium card: gradient hairline border + cursor-tracked spotlight.
 * The spotlight only reacts to mouse pointers — plain card on touch.
 */
export function GlowCard({ children, className }: GlowCardProps) {
  return (
    <div
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return
        const rect = event.currentTarget.getBoundingClientRect()
        event.currentTarget.style.setProperty(
          "--spot-x",
          `${event.clientX - rect.left}px`
        )
        event.currentTarget.style.setProperty(
          "--spot-y",
          `${event.clientY - rect.top}px`
        )
      }}
      className={cn(
        "group/card relative overflow-hidden rounded-2xl card-shine",
        "before:pointer-events-none before:absolute before:inset-0 before:z-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
        "before:bg-[radial-gradient(280px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),var(--brand-muted),transparent_70%)]",
        className
      )}
    >
      {children}
    </div>
  )
}
