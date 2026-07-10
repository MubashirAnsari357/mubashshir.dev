import type { AvailabilityStatus } from "@/lib/content/domain"
import { cn } from "@/lib/utils"

const DOT_COLOR: Record<AvailabilityStatus, string> = {
  available: "bg-emerald-500",
  "open-to-offers": "bg-amber-500",
  unavailable: "bg-muted-foreground",
}

/** Glass pill with a pulsing status dot — hero + footer. */
export function AvailabilityBadge({
  status,
  label,
  className,
}: {
  status: AvailabilityStatus
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border glass px-3 py-1 font-mono text-xs text-muted-foreground",
        className
      )}
    >
      <span className="relative flex size-2" aria-hidden>
        <span
          className={cn(
            "absolute inline-flex size-full animate-pulse-dot rounded-full",
            DOT_COLOR[status]
          )}
        />
        <span
          className={cn(
            "relative inline-flex size-2 rounded-full",
            DOT_COLOR[status]
          )}
        />
      </span>
      {label}
    </span>
  )
}
