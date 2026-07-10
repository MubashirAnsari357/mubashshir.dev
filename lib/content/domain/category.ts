export type CategoryKind = "project" | "blog" | "skill"

export interface Category {
  id: string
  name: string
  slug: string
  kind: CategoryKind
  description?: string
  order: number
}
