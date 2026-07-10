import type {
  MediaItem,
  Project,
  ProjectSummary,
  SeoMetadata,
} from "@/lib/content/domain"
import { mapImage, type RawSanityImage } from "./image"
import {
  mapCategories,
  type RawCategory,
  mapTechnology,
  type RawTechnology,
} from "./misc"
import { mapRichText } from "./rich-text"

export interface RawSeo {
  metaTitle?: string | null
  metaDescription?: string | null
  ogImage?: RawSanityImage | null
  noIndex?: boolean | null
  canonicalUrl?: string | null
}

export function mapSeo(raw: RawSeo | null | undefined): SeoMetadata {
  return {
    title: raw?.metaTitle ?? undefined,
    description: raw?.metaDescription ?? undefined,
    image: mapImage(raw?.ogImage) ?? undefined,
    noIndex: raw?.noIndex ?? undefined,
    canonicalUrl: raw?.canonicalUrl ?? undefined,
  }
}

export interface RawProjectSummary {
  id: string
  title: string
  slug: string
  tagline: string
  coverImage?: RawSanityImage | null
  technologies?: Array<{ name: string; slug: string }> | null
  categories?: RawCategory[] | null
  tags?: string[] | null
  featured?: boolean | null
  status: ProjectSummary["status"]
  githubUrl?: string | null
  demoUrl?: string | null
}

export function mapProjectSummary(raw: RawProjectSummary): ProjectSummary {
  return {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    tagline: raw.tagline,
    coverImage: mapImage(raw.coverImage),
    technologies: raw.technologies ?? [],
    categories: mapCategories(raw.categories),
    tags: raw.tags ?? [],
    featured: raw.featured ?? false,
    status: raw.status,
    githubUrl: raw.githubUrl ?? undefined,
    demoUrl: raw.demoUrl ?? undefined,
  }
}

type RawGalleryItem =
  | ({ _type: "customImage" } & RawSanityImage)
  | { _type: "videoEmbed"; url?: string | null; title?: string | null }

export interface RawProject extends Omit<RawProjectSummary, "technologies"> {
  gallery?: RawGalleryItem[] | null
  problem?: unknown[] | null
  solution?: unknown[] | null
  features?: string[] | null
  architecture?: unknown[] | null
  challenges?: unknown[] | null
  lessons?: unknown[] | null
  technologies?: RawTechnology[] | null
  startedAt?: string | null
  completedAt?: string | null
  order?: number | null
  seo?: RawSeo | null
  updatedAt: string
}

const rt = (value: unknown[] | null | undefined) =>
  mapRichText(value as Parameters<typeof mapRichText>[0])

export function mapProject(raw: RawProject | null): Project | null {
  if (!raw) return null

  const gallery: MediaItem[] = (raw.gallery ?? []).flatMap(
    (item): MediaItem[] => {
      if (item._type === "customImage") {
        const image = mapImage(item)
        return image ? [{ kind: "image", image }] : []
      }
      if (item._type === "videoEmbed" && item.url) {
        return [
          { kind: "video", url: item.url, title: item.title ?? undefined },
        ]
      }
      return []
    }
  )

  return {
    id: raw.id,
    title: raw.title,
    slug: raw.slug,
    tagline: raw.tagline,
    coverImage: mapImage(raw.coverImage),
    gallery,
    problem: rt(raw.problem),
    solution: rt(raw.solution),
    features: raw.features ?? [],
    architecture: rt(raw.architecture),
    challenges: rt(raw.challenges),
    lessons: rt(raw.lessons),
    technologies: (raw.technologies ?? []).map(mapTechnology),
    categories: mapCategories(raw.categories),
    tags: raw.tags ?? [],
    featured: raw.featured ?? false,
    status: raw.status,
    githubUrl: raw.githubUrl ?? undefined,
    demoUrl: raw.demoUrl ?? undefined,
    startedAt: raw.startedAt ?? undefined,
    completedAt: raw.completedAt ?? undefined,
    order: raw.order ?? 0,
    seo: mapSeo(raw.seo),
    updatedAt: raw.updatedAt,
  }
}
