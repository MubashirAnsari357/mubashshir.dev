import type { Image } from "./image"

export interface Education {
  id: string
  institution: string
  url?: string
  logo?: Image
  degree: string
  field: string
  /** ISO dates. */
  startDate: string
  endDate?: string
  grade?: string
  summary?: string
}
