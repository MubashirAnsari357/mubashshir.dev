import { cacheLife, cacheTag } from "next/cache"
import { Feed } from "feed"

import { env } from "@/config/env"
import { siteConfig } from "@/config/site"
import { tags } from "@/lib/content/cache-tags"
import { getSiteSettings } from "@/lib/content/services/profile-service"
import { listPosts } from "@/lib/content/services/post-service"

async function buildFeedXml() {
  "use cache"
  cacheTag(tags.post, tags.siteSettings)
  cacheLife("days")

  const [settings, posts] = await Promise.all([
    getSiteSettings(),
    listPosts({ limit: 20 }),
  ])

  const base = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "")
  const siteName = settings?.siteName ?? siteConfig.name

  const feed = new Feed({
    title: siteName,
    description: settings?.description ?? siteConfig.description,
    id: base,
    link: base,
    language: "en",
    copyright: `All rights reserved, ${siteName}`,
    feedLinks: { rss2: `${base}/feed.xml` },
  })

  for (const post of posts) {
    feed.addItem({
      title: post.title,
      id: `${base}/blog/${post.slug}`,
      link: `${base}/blog/${post.slug}`,
      description: post.excerpt,
      date: new Date(post.publishedAt),
      category: post.categories.map((category) => ({ name: category.name })),
      image: post.coverImage?.url,
    })
  }

  return feed.rss2()
}

export async function GET() {
  const xml = await buildFeedXml()
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  })
}
