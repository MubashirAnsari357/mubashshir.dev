"use client"

import { createContext, useContext } from "react"
import {
  m,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"

import { cn } from "@/lib/utils"

/** Normalized pointer position (-0.5 … 0.5) shared with layers. */
const ParallaxContext = createContext<{
  x: MotionValue<number>
  y: MotionValue<number>
} | null>(null)

interface MouseParallaxProps {
  children: React.ReactNode
  className?: string
}

export function MouseParallax({ children, className }: MouseParallaxProps) {
  const reduced = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 60, damping: 20 })
  const y = useSpring(rawY, { stiffness: 60, damping: 20 })

  return (
    <ParallaxContext.Provider value={{ x, y }}>
      <div
        className={cn("relative", className)}
        onPointerMove={(event) => {
          if (reduced || event.pointerType !== "mouse") return
          const rect = event.currentTarget.getBoundingClientRect()
          rawX.set((event.clientX - rect.left) / rect.width - 0.5)
          rawY.set((event.clientY - rect.top) / rect.height - 0.5)
        }}
      >
        {children}
      </div>
    </ParallaxContext.Provider>
  )
}

interface ParallaxLayerProps {
  children: React.ReactNode
  /** Movement multiplier in px per full pointer sweep. Keep tiny (0.02–0.08). */
  depth?: number
  className?: string
}

export function ParallaxLayer({
  children,
  depth = 0.05,
  className,
}: ParallaxLayerProps) {
  const context = useContext(ParallaxContext)
  const zero = useMotionValue(0)
  const x = useTransform(context?.x ?? zero, (value) => value * depth * 1000)
  const y = useTransform(context?.y ?? zero, (value) => value * depth * 1000)

  return (
    <m.div className={className} style={{ x, y }} aria-hidden>
      {children}
    </m.div>
  )
}
