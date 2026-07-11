"use client"

import { m, type Variants } from "motion/react"

import { EASE_OUT, REVEAL_DURATION, STAGGER_STEP, VIEWPORT } from "./constants"

const groupVariants: Variants = {
  hidden: {},
  visible: (delay: number = 0) => ({
    transition: { staggerChildren: STAGGER_STEP, delayChildren: delay },
  }),
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: REVEAL_DURATION, ease: EASE_OUT },
  },
}

interface StaggerGroupProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function StaggerGroup({
  children,
  delay = 0,
  className,
}: StaggerGroupProps) {
  return (
    <m.div
      className={className}
      custom={delay}
      variants={groupVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </m.div>
  )
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <m.div className={className} variants={itemVariants}>
      {children}
    </m.div>
  )
}
