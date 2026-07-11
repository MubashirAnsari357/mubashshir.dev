import type { Image } from "./image"
import type { RichText } from "./rich-text"

export type SocialPlatform =
  "github" | "linkedin" | "x" | "email" | "website" | "youtube" | "other"

export interface SocialLink {
  platform: SocialPlatform
  label: string
  url: string
  handle?: string
}

export type AvailabilityStatus = "available" | "open-to-offers" | "unavailable"

export interface Availability {
  status: AvailabilityStatus
  label: string
  showInHero: boolean
}

export interface Profile {
  name: string
  headline: string
  shortBio: string
  about: RichText
  avatar: Image | null
  location: string
  email: string
  availability: Availability
  socialLinks: SocialLink[]
}
