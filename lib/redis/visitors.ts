import "server-only"

import { createHash } from "node:crypto"
import { after } from "next/server"

import { env } from "@/config/env"
import { getRedis } from "./client"

/**
 * Privacy-friendly visit counting: a salted hash of ip+ua that rotates
 * daily (keys expire after 24h) dedupes visitors; no raw identifiers are
 * ever stored. The increment runs in `after()` so it never blocks the
 * response stream.
 */
export async function recordVisit(
  ip: string,
  userAgent: string
): Promise<number | null> {
  const redis = getRedis()
  if (!redis) return null

  const day = new Date().toISOString().slice(0, 10)
  const visitorHash = createHash("sha256")
    .update(`${ip}:${userAgent}:${day}:${env.VISITOR_HASH_SALT ?? "salt"}`)
    .digest("hex")

  after(async () => {
    const isNew = await redis.set(`visit:${visitorHash}`, 1, {
      nx: true,
      ex: 86_400,
    })
    if (isNew) await redis.incr("views:site")
  })

  return (await redis.get<number>("views:site")) ?? 0
}
