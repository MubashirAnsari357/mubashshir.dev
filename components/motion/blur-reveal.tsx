"use client"

import { m } from "motion/react"

import { EASE_OUT, VIEWPORT } from "./constants"

interface BlurRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

/** Opacity + blur entrance — hero descriptions, article intros. */
export function BlurReveal({
  children,
  delay = 0,
  className,
}: BlurRevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
    >
      {children}
    </m.div>
  )
}
