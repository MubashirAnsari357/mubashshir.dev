"use client"

import { domAnimation, LazyMotion, MotionConfig } from "motion/react"

/**
 * App-wide Motion setup: lazy-loads the DOM animation feature set (keeps
 * the initial bundle tiny; `strict` forbids accidental full `motion.*`
 * imports) and honors the user's reduced-motion preference globally.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
