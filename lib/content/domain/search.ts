/** Lightweight entry powering the command palette / global search. */
export interface SearchDocument {
  id: string
  type: "project" | "post" | "page"
  title: string
  subtitle?: string
  url: string
  keywords: string[]
}

/** Slug + freshness — sitemap and generateStaticParams. */
export interface SlugEntry {
  slug: string
  /** ISO datetime. */
  updatedAt: string
}
