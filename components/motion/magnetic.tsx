"use client"

import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react"

import { cn } from "@/lib/utils"

interface MagneticProps {
  children: React.ReactNode
  /** Fraction of the pointer offset the element follows. */
  strength?: number
  className?: string
}

/** Pointer-follow hover for CTAs and icons. No-op for touch/reduced motion. */
export function Magnetic({
  children,
  strength = 0.25,
  className,
}: MagneticProps) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20 })
  const springY = useSpring(y, { stiffness: 260, damping: 20 })

  if (reduced) {
    return <div className={cn("inline-block", className)}>{children}</div>
  }

  return (
    <m.div
      className={cn("inline-block", className)}
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return
        const rect = event.currentTarget.getBoundingClientRect()
        x.set((event.clientX - rect.left - rect.width / 2) * strength)
        y.set((event.clientY - rect.top - rect.height / 2) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.div>
  )
}
