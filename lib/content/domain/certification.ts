import type { Image } from "./image"

export interface Certification {
  id: string
  title: string
  issuer: string
  logo?: Image
  /** ISO dates. */
  issueDate: string
  expiryDate?: string
  credentialId?: string
  credentialUrl?: string
  skills: string[]
}
