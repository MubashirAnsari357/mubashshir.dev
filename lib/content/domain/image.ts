/**
 * Normalized image — CMS pipeline specifics (Sanity CDN params, hotspot,
 * crop) are resolved in the adapter so the UI can feed this straight into
 * `next/image` with zero layout shift.
 */
export interface Image {
  url: string
  width: number
  height: number
  aspectRatio: number
  alt: string
  /** Low-quality placeholder (data URI) for `placeholder="blur"`. */
  blurDataURL?: string
  caption?: string
}

export interface FileAsset {
  url: string
  filename: string
  mimeType: string
  sizeBytes: number
}

export type MediaItem =
  | { kind: "image"; image: Image }
  | { kind: "video"; url: string; title?: string; poster?: Image }
