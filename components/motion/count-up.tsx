"use client"

import { useEffect, useRef } from "react"
import { animate, useInView, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

interface CountUpProps {
  value: number
  suffix?: string
  duration?: number
  className?: string
}

/**
 * Animates 0 → value on first view, writing straight to the DOM node (no
 * per-frame React renders). Renders the final value for no-JS/SEO and shows
 * it immediately under reduced motion.
 */
export function CountUp({
  value,
  suffix = "",
  duration = 1.2,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10% 0px" })
  const reduced = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!inView || !node || reduced) return
    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        node.textContent = `${Math.round(latest).toLocaleString("en-US")}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix, duration, reduced])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  )
}
