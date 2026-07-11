import type { Image } from "./image"

export interface SiteSettings {
  siteName: string
  siteUrl: string
  /** e.g. "%s — Mubashshir Ansari" */
  titleTemplate: string
  description: string
  keywords: string[]
  defaultOgImage?: Image
  locale: string
}
