import type { Category } from "./category"
import type { Image } from "./image"

export interface Skill {
  id: string
  name: string
  /** 1–5; presentation may choose to ignore it (no progress bars). */
  level?: number
  icon?: Image
  categoryId: string
  featured: boolean
  order: number
}

export interface SkillGroup {
  category: Category
  skills: Skill[]
}
