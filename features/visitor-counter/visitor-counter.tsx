import { headers } from "next/headers"

import { CountUp } from "@/components/motion/count-up"
import { recordVisit } from "@/lib/redis/visitors"

/**
 * The site's one deliberate dynamic hole — mount inside <Suspense>. Reads
 * request headers, so it streams at request time while everything around
 * it stays prerendered.
 */
export async function VisitorCounter() {
  const requestHeaders = await headers()
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
  const userAgent = requestHeaders.get("user-agent") ?? ""

  const count = await recordVisit(ip, userAgent)
  if (count === null) return null

  return (
    <p className="font-mono text-xs text-muted-foreground/60">
      visitor № <CountUp value={count} duration={0.8} />
    </p>
  )
}
