import type { Category } from "./category"
import type { Image } from "./image"
import type { HeadingRef, RichText } from "./rich-text"
import type { SeoMetadata } from "./seo"

export interface PostSummary {
  id: string
  title: string
  slug: string
  excerpt: string
  coverImage: Image | null
  categories: Category[]
  tags: string[]
  /** ISO datetime. */
  publishedAt: string
  readingTimeMinutes: number
  featured: boolean
}

export interface Post extends PostSummary {
  body: RichText
  /** h2/h3 refs for the table of contents. */
  headings: HeadingRef[]
  /** ISO datetime. */
  updatedAt?: string
  wordCount: number
  seo: SeoMetadata
}
