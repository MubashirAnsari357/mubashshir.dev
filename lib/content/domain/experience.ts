import type { Image } from "./image"
import type { Technology } from "./technology"

export type EmploymentType =
  "full-time" | "part-time" | "contract" | "freelance" | "internship"

export type WorkMode = "remote" | "hybrid" | "onsite"

export interface Experience {
  id: string
  company: string
  companyUrl?: string
  logo?: Image
  role: string
  employmentType: EmploymentType
  workMode?: WorkMode
  location?: string
  /** ISO date. */
  startDate: string
  /** ISO date; null while `isCurrent`. */
  endDate: string | null
  isCurrent: boolean
  summary: string
  highlights: string[]
  technologies: Technology[]
}
