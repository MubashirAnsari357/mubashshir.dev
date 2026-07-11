"use client"

import { m } from "motion/react"

import { EASE_OUT, REVEAL_DURATION, VIEWPORT } from "./constants"

interface RevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

/** Fade + rise entrance, once per page life. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: REVEAL_DURATION, delay, ease: EASE_OUT }}
    >
      {children}
    </m.div>
  )
}
