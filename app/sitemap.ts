import type { MetadataRoute } from "next"

import { env } from "@/config/env"
import { listPostSlugs } from "@/lib/content/services/post-service"
import { listProjectSlugs } from "@/lib/content/services/project-service"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  const [projects, posts] = await Promise.all([
    listProjectSlugs(),
    listPostSlugs(),
  ])

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/projects`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.5 },
  ]

  return [
    ...staticRoutes,
    ...projects.map((entry) => ({
      url: `${base}/projects/${entry.slug}`,
      lastModified: entry.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((entry) => ({
      url: `${base}/blog/${entry.slug}`,
      lastModified: entry.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
