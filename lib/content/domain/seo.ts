import type { Image } from "./image"

/** Per-document SEO overrides; pages fall back to sensible defaults. */
export interface SeoMetadata {
  title?: string
  description?: string
  image?: Image
  noIndex?: boolean
  canonicalUrl?: string
}
