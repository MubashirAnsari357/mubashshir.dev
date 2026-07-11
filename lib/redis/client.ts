import { Redis } from "@upstash/redis"

import { env } from "@/config/env"

let redis: Redis | null = null

/** Null when Upstash isn't configured — callers must fail soft. */
export function getRedis(): Redis | null {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null
  redis ??= new Redis({
    url: env.UPSTASH_REDIS_REST_URL,
    token: env.UPSTASH_REDIS_REST_TOKEN,
  })
  return redis
}
