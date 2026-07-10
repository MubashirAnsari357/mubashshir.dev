"use client"

import { m, useReducedMotion, useScroll, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

/**
 * Fixed top reading-progress bar for long-form pages. Kept under reduced
 * motion (it's informational), just without the spring smoothing.
 */
export function ScrollProgress({ className }: { className?: string }) {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })

  return (
    <m.div
      aria-hidden
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-brand to-brand/40",
        className
      )}
      style={{ scaleX: reduced ? scrollYProgress : smooth }}
    />
  )
}
