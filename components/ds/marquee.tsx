import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

interface MarqueeProps {
  children: React.ReactNode
  /** Full loop duration, e.g. "40s". Slower = calmer. */
  duration?: string
  reverse?: boolean
  className?: string
}

/**
 * CSS-only marquee: duplicated track translated -50%, edge-faded via mask.
 * Pauses on hover/focus-within; reduced motion stops it entirely
 * (globals.css) leaving a static row.
 */
export function Marquee({
  children,
  duration = "40s",
  reverse,
  className,
}: MarqueeProps) {
  return (
    <div
      className={cn("group relative overflow-hidden", className)}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div
        className={cn(
          "flex w-max animate-marquee gap-4 group-focus-within:[animation-play-state:paused] group-hover:[animation-play-state:paused]",
          reverse && "[animation-direction:reverse]"
        )}
        style={{ "--marquee-duration": duration } as CSSProperties}
      >
        <div className="flex shrink-0 items-center gap-4">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center gap-4">
          {children}
        </div>
      </div>
    </div>
  )
}
