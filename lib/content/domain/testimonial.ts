import type { Image } from "./image"

export interface Testimonial {
  id: string
  quote: string
  authorName: string
  authorRole: string
  authorCompany?: string
  avatar?: Image
  linkedinUrl?: string
  /** e.g. "Worked together at Acme" */
  relationship?: string
  featured: boolean
  /** ISO date. */
  date?: string
}
