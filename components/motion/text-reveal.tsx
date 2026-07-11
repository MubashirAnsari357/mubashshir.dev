"use client"

import { m } from "motion/react"

import { cn } from "@/lib/utils"
import { EASE_OUT, VIEWPORT } from "./constants"

interface TextRevealProps {
  text: string
  delay?: number
  className?: string
}

/** Word-by-word masked rise for headlines. */
export function TextReveal({ text, delay = 0, className }: TextRevealProps) {
  const words = text.split(" ")
  return (
    <m.span
      className={cn("inline", className)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ staggerChildren: 0.04, delayChildren: delay }}
    >
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom"
        >
          <m.span
            className="inline-block"
            variants={{
              hidden: { y: "110%" },
              visible: {
                y: 0,
                transition: { duration: 0.5, ease: EASE_OUT },
              },
            }}
          >
            {word}
            {index < words.length - 1 ? " " : null}
          </m.span>
        </span>
      ))}
    </m.span>
  )
}
