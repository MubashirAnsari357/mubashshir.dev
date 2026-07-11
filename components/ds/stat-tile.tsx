import { CountUp } from "@/components/motion/count-up"
import { cn } from "@/lib/utils"

interface StatTileProps {
  value: number
  label: string
  suffix?: string
  className?: string
}

/** Big animated number + mono label. */
export function StatTile({ value, label, suffix, className }: StatTileProps) {
  return (
    <div className={cn("rounded-2xl p-6 card-shine", className)}>
      <div className="text-display font-semibold">
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className="mt-1 font-mono text-xs tracking-wider text-muted-foreground uppercase">
        {label}
      </div>
    </div>
  )
}
