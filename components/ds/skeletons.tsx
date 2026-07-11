import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/**
 * Skeletons mirror the exact layout shell of their real counterparts
 * (same aspect ratios, same fixed heights) so swaps cause zero CLS.
 */

export function ProjectCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl card-shine", className)}>
      <Skeleton className="aspect-[16/10] w-full rounded-none" />
      <div className="space-y-3 p-6">
        <Skeleton className="h-6 w-3/5" />
        <Skeleton className="h-4 w-4/5" />
        <div className="flex gap-2 pt-1">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  )
}

export function ProjectGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {Array.from({ length: count }, (_, index) => (
        <ProjectCardSkeleton key={index} />
      ))}
    </div>
  )
}

export function PostRowSkeleton() {
  return (
    <div className="flex items-start gap-6 py-6">
      <Skeleton className="hidden aspect-[16/9] w-40 shrink-0 rounded-xl sm:block" />
      <div className="min-w-0 flex-1 space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  )
}

export function PostListSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="divide-y divide-border">
      {Array.from({ length: count }, (_, index) => (
        <PostRowSkeleton key={index} />
      ))}
    </div>
  )
}

export function TimelineSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-10 pl-8">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="space-y-3">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-6 w-64" />
          <Skeleton className="h-16 w-full max-w-xl" />
        </div>
      ))}
    </div>
  )
}

export function ContributionGraphSkeleton() {
  return (
    <div className="rounded-2xl p-6 card-shine">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-4 h-[120px] w-full" />
    </div>
  )
}

export function CounterSkeleton() {
  return <Skeleton className="inline-block h-4 w-24 align-middle" />
}
