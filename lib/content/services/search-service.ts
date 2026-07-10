import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { tags } from "@/lib/content/cache-tags"
import { getContentRepository } from "@/lib/content/repository"

/** Lightweight index for the command palette (projects + posts + pages). */
export async function getSearchDocuments() {
  "use cache"
  cacheTag(tags.search)
  cacheLife("days")
  return getContentRepository().getSearchDocuments()
}
