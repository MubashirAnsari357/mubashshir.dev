import { cn } from "@/lib/utils"

/**
 * Two slow-drifting brand orbs — pure CSS (transform keyframes only), no JS.
 * Reduced motion: the drift stops but the static glow stays (globals.css).
 */
export function AnimatedGradient({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div className="absolute -top-48 left-1/2 size-[42rem] -translate-x-1/2 animate-orb-a rounded-full bg-brand/15 blur-[128px]" />
      <div className="absolute -top-24 right-[8%] size-[28rem] animate-orb-b rounded-full bg-[oklch(0.6_0.15_307/12%)] blur-[112px]" />
    </div>
  )
}
