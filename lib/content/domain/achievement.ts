import type { Image } from "./image"

export interface Achievement {
  id: string
  title: string
  /** ISO date. */
  date: string
  description: string
  url?: string
  image?: Image
}
