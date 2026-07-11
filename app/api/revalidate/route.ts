import type { NextRequest } from "next/server"
import { revalidateTag } from "next/cache"
import { parseBody } from "next-sanity/webhook"

import { env } from "@/config/env"
import { tags } from "@/lib/content/cache-tags"

/**
 * Sanity webhook → cache invalidation. Configure in sanity.io/manage:
 * POST <site>/api/revalidate, projection `{_type, "slug": slug.current}`,
 * trigger on create/update/delete, secret = SANITY_REVALIDATE_SECRET.
 */

type WebhookBody = { _type: string; slug?: string | null }

/** Which cache tags a document type invalidates (incl. embedding docs). */
const TYPE_TO_TAGS: Record<string, (slug?: string | null) => string[]> = {
  profile: () => [tags.profile],
  siteSettings: () => [tags.siteSettings],
  navigation: () => [tags.navigation],
  socialLinks: () => [tags.socialLinks, tags.profile],
  resume: () => [tags.resume],
  experience: () => [tags.experience],
  // Technologies/categories are embedded in projects, posts, experiences.
  technology: () => [tags.technology, tags.project, tags.experience],
  category: () => [tags.category, tags.project, tags.post, tags.skill],
  project: (slug) => [
    tags.project,
    ...(slug ? [tags.projectDetail(slug)] : []),
    tags.search,
  ],
  post: (slug) => [
    tags.post,
    ...(slug ? [tags.postDetail(slug)] : []),
    tags.search,
  ],
  skill: () => [tags.skill],
  education: () => [tags.education],
  certification: () => [tags.certification],
  achievement: () => [tags.achievement],
  testimonial: () => [tags.testimonial],
}

export async function POST(request: NextRequest) {
  if (!env.SANITY_REVALIDATE_SECRET) {
    return Response.json(
      { error: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 500 }
    )
  }

  try {
    const { isValidSignature, body } = await parseBody<WebhookBody>(
      request,
      env.SANITY_REVALIDATE_SECRET
    )

    if (!isValidSignature) {
      return Response.json({ error: "Invalid signature" }, { status: 401 })
    }
    if (!body?._type) {
      return Response.json({ error: "Missing _type" }, { status: 400 })
    }

    const tagList = TYPE_TO_TAGS[body._type]?.(body.slug) ?? []
    for (const tag of tagList) {
      // { expire: 0 } = immediate expiration — required for webhooks (the
      // 'max' profile only marks entries stale for lazy background refresh,
      // which never converges for externally-triggered invalidation).
      revalidateTag(tag, { expire: 0 })
    }

    return Response.json({ revalidated: tagList, type: body._type })
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    )
  }
}
