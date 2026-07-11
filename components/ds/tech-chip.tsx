import { cn } from "@/lib/utils"

/** Mono pill for technology/tag names. */
export function TechChip({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-xs text-muted-foreground",
        "transition-colors hover:border-brand/30 hover:text-foreground",
        className
      )}
    >
      {label}
    </span>
  )
}
