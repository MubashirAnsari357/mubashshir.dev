import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url"

import type { FileAsset, Image } from "@/lib/content/domain"
import { sanityClient } from "../client"

const builder = createImageUrlBuilder(sanityClient)

/** Shape produced by the shared image projection in queries.ts. */
export interface RawSanityImage {
  asset?: { _ref: string }
  hotspot?: { x: number; y: number; height: number; width: number }
  crop?: { top: number; bottom: number; left: number; right: number }
  alt?: string
  caption?: string
  meta?: {
    lqip?: string
    width?: number
    height?: number
    aspectRatio?: number
  } | null
}

/**
 * Normalizes a Sanity image to the domain `Image`. The URL is built with
 * the image pipeline (crop/hotspot applied, auto format); dimensions are
 * crop-adjusted so `next/image` reserves the correct box.
 */
export function mapImage(raw: RawSanityImage | null | undefined): Image | null {
  if (!raw?.asset?._ref || !raw.meta?.width || !raw.meta.height) return null

  let { width, height } = raw.meta
  if (raw.crop) {
    width = Math.round(width * (1 - raw.crop.left - raw.crop.right))
    height = Math.round(height * (1 - raw.crop.top - raw.crop.bottom))
  }

  const url = builder
    .image(raw as SanityImageSource)
    .auto("format")
    .url()

  return {
    url,
    width,
    height,
    aspectRatio: width / height,
    alt: raw.alt ?? "",
    blurDataURL: raw.meta.lqip ?? undefined,
    caption: raw.caption ?? undefined,
  }
}

export interface RawSanityFile {
  url?: string
  originalFilename?: string
  mimeType?: string
  size?: number
}

export function mapFileAsset(
  raw: RawSanityFile | null | undefined
): FileAsset | null {
  if (!raw?.url) return null
  return {
    url: raw.url,
    filename: raw.originalFilename ?? "file",
    mimeType: raw.mimeType ?? "application/octet-stream",
    sizeBytes: raw.size ?? 0,
  }
}
