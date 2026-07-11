"use server"

import { createHash } from "node:crypto"
import { headers } from "next/headers"
import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { Resend } from "resend"

import { env } from "@/config/env"
import { contactSchema } from "./schema"

export interface ContactActionState {
  status: "idle" | "success" | "error"
  message?: string
  /** Changes on every submit so the client can react to repeat outcomes. */
  timestamp?: number
}

let ratelimit: Ratelimit | null = null

function getRatelimit() {
  if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null
  ratelimit ??= new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(3, "1 h"),
    prefix: "ratelimit:contact",
  })
  return ratelimit
}

export async function sendContactMessage(
  _previous: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const timestamp = Date.now()

  // Honeypot filled, no human interaction recorded, or submitted inhumanly
  // fast → silent "success".
  const honeypot = formData.get("website")
  const startedAt = Number(formData.get("startedAt"))
  if (
    (typeof honeypot === "string" && honeypot.length > 0) ||
    !Number.isFinite(startedAt) ||
    startedAt <= 0 ||
    timestamp - startedAt < 3000
  ) {
    return { status: "success", timestamp }
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  })
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please double-check the form and try again.",
      timestamp,
    }
  }

  // Rate limit by salted, hashed IP — no raw addresses stored.
  const limiter = getRatelimit()
  if (limiter) {
    const requestHeaders = await headers()
    const ip =
      requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"
    const day = new Date().toISOString().slice(0, 10)
    const key = createHash("sha256")
      .update(`${ip}:${day}:${env.VISITOR_HASH_SALT ?? "salt"}`)
      .digest("hex")
    const { success } = await limiter.limit(key)
    if (!success) {
      return {
        status: "error",
        message: "Too many messages in a short time — please try again later.",
        timestamp,
      }
    }
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_EMAIL_TO || !env.CONTACT_EMAIL_FROM) {
    return {
      status: "error",
      message:
        "The contact form isn't wired up yet — please email me directly instead.",
      timestamp,
    }
  }

  const resend = new Resend(env.RESEND_API_KEY)
  const { data } = parsed
  const { error } = await resend.emails.send({
    from: env.CONTACT_EMAIL_FROM,
    to: env.CONTACT_EMAIL_TO,
    replyTo: data.email,
    subject: `[Portfolio] ${data.subject}`,
    text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
  })

  if (error) {
    return {
      status: "error",
      message: "Something went wrong sending your message — please try again.",
      timestamp,
    }
  }

  return { status: "success", timestamp }
}
