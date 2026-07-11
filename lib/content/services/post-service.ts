import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { tags } from "@/lib/content/cache-tags"
import { getContentRepository } from "@/lib/content/repository"

export async function listPosts(opts?: {
  categorySlug?: string
  tag?: string
  limit?: number
}) {
  "use cache"
  cacheTag(tags.post, tags.category)
  cacheLife("days")
  return getContentRepository().listPosts(opts)
}

export async function listFeaturedPosts(limit: number) {
  "use cache"
  cacheTag(tags.post)
  cacheLife("days")
  return getContentRepository().listFeaturedPosts(limit)
}

export async function getPost(slug: string) {
  "use cache"
  cacheTag(tags.post, tags.postDetail(slug))
  cacheLife("days")
  return getContentRepository().getPostBySlug(slug)
}

export async function listPostSlugs() {
  "use cache"
  cacheTag(tags.post)
  cacheLife("days")
  return getContentRepository().listPostSlugs()
}

export async function listBlogCategories() {
  "use cache"
  cacheTag(tags.category)
  cacheLife("days")
  return getContentRepository().listCategories("blog")
}
