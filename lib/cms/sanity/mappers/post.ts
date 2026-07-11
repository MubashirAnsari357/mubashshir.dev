import type { Post, PostSummary } from "@/lib/content/domain"
import { readingTimeMinutes } from "@/lib/reading-time"
import { mapImage, type RawSanityImage } from "./image"
import { mapCategories, type RawCategory } from "./misc"
import { mapSeo, type RawSeo } from "./project"
import { extractHeadings, mapRichText } from "./rich-text"

export interface RawPostSummary {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage?: RawSanityImage | null
  categories?: RawCategory[] | null
  tags?: string[] | null
  publishedAt: string
  featured?: boolean | null
  /** Computed in GROQ from pt::text(body) — summaries never fetch the body. */
  wordCount?: number | null
}

export function mapPostSummary(raw: RawPostSummary): PostSummary {
  return {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    excerpt: raw.excerpt,
    coverImage: mapImage(raw.coverImage),
    categories: mapCategories(raw.categories),
    tags: raw.tags ?? [],
    publishedAt: raw.publishedAt,
    readingTimeMinutes: readingTimeMinutes(raw.wordCount ?? 0),
    featured: raw.featured ?? false,
  }
}

export interface RawPost extends RawPostSummary {
  body?: unknown[] | null
  seo?: RawSeo | null
  updatedAt?: string | null
}

export function mapPost(raw: RawPost | null): Post | null {
  if (!raw) return null
  const body = mapRichText(raw.body as Parameters<typeof mapRichText>[0])
  return {
    ...mapPostSummary({ ...raw, wordCount: body.wordCount }),
    body,
    headings: extractHeadings(body),
    updatedAt: raw.updatedAt ?? undefined,
    wordCount: body.wordCount,
    seo: mapSeo(raw.seo),
  }
}
