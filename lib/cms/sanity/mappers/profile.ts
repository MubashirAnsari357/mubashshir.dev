import type { Availability, Profile, SocialLink } from "@/lib/content/domain"
import { mapImage, type RawSanityImage } from "./image"
import { mapRichText } from "./rich-text"

export interface RawProfile {
  name: string
  headline: string
  shortBio: string
  about?: unknown[] | null
  avatar?: RawSanityImage | null
  location: string
  email: string
  availability?: {
    status?: Availability["status"] | null
    label?: string | null
    showInHero?: boolean | null
  } | null
  socialLinks?: Array<{
    platform: SocialLink["platform"]
    label: string
    url: string
    handle?: string | null
  }> | null
}

export function mapProfile(raw: RawProfile | null): Profile | null {
  if (!raw) return null
  return {
    name: raw.name,
    headline: raw.headline,
    shortBio: raw.shortBio,
    about: mapRichText(raw.about as Parameters<typeof mapRichText>[0]),
    avatar: mapImage(raw.avatar),
    location: raw.location,
    email: raw.email,
    availability: {
      status: raw.availability?.status ?? "unavailable",
      label: raw.availability?.label ?? "",
      showInHero: raw.availability?.showInHero ?? false,
    },
    socialLinks: (raw.socialLinks ?? []).map((link) => ({
      platform: link.platform,
      label: link.label,
      url: link.url,
      handle: link.handle ?? undefined,
    })),
  }
}
