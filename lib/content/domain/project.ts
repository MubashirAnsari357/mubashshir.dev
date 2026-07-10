import type { Category } from "./category"
import type { Image, MediaItem } from "./image"
import type { RichText } from "./rich-text"
import type { SeoMetadata } from "./seo"
import type { Technology } from "./technology"

export type ProjectStatus = "live" | "in-progress" | "archived"

/** Card/list projection — everything grids and search need, nothing more. */
export interface ProjectSummary {
  id: string
  title: string
  slug: string
  tagline: string
  coverImage: Image | null
  technologies: Pick<Technology, "name" | "slug">[]
  categories: Category[]
  tags: string[]
  featured: boolean
  status: ProjectStatus
  githubUrl?: string
  demoUrl?: string
}

export interface Project extends Omit<ProjectSummary, "technologies"> {
  gallery: MediaItem[]
  problem: RichText
  solution: RichText
  features: string[]
  architecture: RichText
  challenges: RichText
  lessons: RichText
  technologies: Technology[]
  /** ISO dates. */
  startedAt?: string
  completedAt?: string
  order: number
  seo: SeoMetadata
  updatedAt: string
}
