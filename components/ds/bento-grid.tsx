import { cn } from "@/lib/utils"

/** 12-col bento shell; cells size themselves with col-span utilities. */
export function BentoGrid({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12",
        className
      )}
    >
      {children}
    </div>
  )
}
