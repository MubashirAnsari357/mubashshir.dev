import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { tags } from "@/lib/content/cache-tags"
import { getContentRepository } from "@/lib/content/repository"

export async function listProjects() {
  "use cache"
  cacheTag(tags.project, tags.category, tags.technology)
  cacheLife("days")
  return getContentRepository().listProjects()
}

export async function listFeaturedProjects(limit: number) {
  "use cache"
  cacheTag(tags.project)
  cacheLife("days")
  return getContentRepository().listFeaturedProjects(limit)
}

export async function getProject(slug: string) {
  "use cache"
  cacheTag(tags.project, tags.projectDetail(slug), tags.technology)
  cacheLife("days")
  return getContentRepository().getProjectBySlug(slug)
}

export async function listProjectSlugs() {
  "use cache"
  cacheTag(tags.project)
  cacheLife("days")
  return getContentRepository().listProjectSlugs()
}

export async function listProjectCategories() {
  "use cache"
  cacheTag(tags.category)
  cacheLife("days")
  return getContentRepository().listCategories("project")
}
