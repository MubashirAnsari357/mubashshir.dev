"use client"

import { useRef } from "react"
import { m, useReducedMotion, useScroll, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

interface TimelineTrackProps {
  children: React.ReactNode
  className?: string
  /** Positions the rail; children should pad past it. */
  railClassName?: string
}

/**
 * Wraps a timeline and draws brand ink down its rail as the section scrolls
 * through the viewport. Reduced motion: the rail renders fully inked.
 */
export function TimelineTrack({
  children,
  className,
  railClassName,
}: TimelineTrackProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.5"],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 40 })

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div
        aria-hidden
        className={cn("absolute top-0 h-full w-px bg-border", railClassName)}
      >
        <m.div
          className="absolute inset-0 origin-top bg-gradient-to-b from-brand to-brand/30"
          style={{ scaleY: reduced ? 1 : scaleY }}
        />
      </div>
      {children}
    </div>
  )
}
