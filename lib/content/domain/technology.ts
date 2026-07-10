import type { Image } from "./image"

export interface Technology {
  id: string
  name: string
  slug: string
  icon?: Image
  url?: string
  color?: string
}
