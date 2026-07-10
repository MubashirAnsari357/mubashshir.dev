import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { tags } from "@/lib/content/cache-tags"
import { getContentRepository } from "@/lib/content/repository"

export async function getProfile() {
  "use cache"
  cacheTag(tags.profile, tags.socialLinks)
  cacheLife("days")
  return getContentRepository().getProfile()
}

export async function getSiteSettings() {
  "use cache"
  cacheTag(tags.siteSettings)
  cacheLife("days")
  return getContentRepository().getSiteSettings()
}

export async function getNavigation() {
  "use cache"
  cacheTag(tags.navigation)
  cacheLife("days")
  return getContentRepository().getNavigation()
}

export async function getResume() {
  "use cache"
  cacheTag(tags.resume)
  cacheLife("days")
  return getContentRepository().getResume()
}
