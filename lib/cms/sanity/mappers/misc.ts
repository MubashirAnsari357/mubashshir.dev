import type {
  Achievement,
  Category,
  Certification,
  Education,
  Experience,
  Navigation,
  Resume,
  SiteSettings,
  Skill,
  SkillGroup,
  Technology,
  Testimonial,
} from "@/lib/content/domain"
import {
  mapFileAsset,
  mapImage,
  type RawSanityFile,
  type RawSanityImage,
} from "./image"

export interface RawCategory {
  id: string
  name: string
  slug: string
  kind: Category["kind"]
  description?: string | null
  order?: number | null
}

export function mapCategory(raw: RawCategory): Category {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    kind: raw.kind,
    description: raw.description ?? undefined,
    order: raw.order ?? 0,
  }
}

export function mapCategories(
  raw: RawCategory[] | null | undefined
): Category[] {
  return (raw ?? []).map(mapCategory)
}

export interface RawTechnology {
  id: string
  name: string
  slug: string
  icon?: RawSanityImage | null
  url?: string | null
  color?: string | null
}

export function mapTechnology(raw: RawTechnology): Technology {
  return {
    id: raw.id,
    name: raw.name,
    slug: raw.slug,
    icon: mapImage(raw.icon) ?? undefined,
    url: raw.url ?? undefined,
    color: raw.color ?? undefined,
  }
}

export interface RawExperience {
  id: string
  company: string
  companyUrl?: string | null
  logo?: RawSanityImage | null
  role: string
  employmentType: Experience["employmentType"]
  workMode?: Experience["workMode"] | null
  location?: string | null
  startDate: string
  endDate?: string | null
  isCurrent?: boolean | null
  summary: string
  highlights?: string[] | null
  technologies?: RawTechnology[] | null
}

export function mapExperience(raw: RawExperience): Experience {
  return {
    id: raw.id,
    company: raw.company,
    companyUrl: raw.companyUrl ?? undefined,
    logo: mapImage(raw.logo) ?? undefined,
    role: raw.role,
    employmentType: raw.employmentType,
    workMode: raw.workMode ?? undefined,
    location: raw.location ?? undefined,
    startDate: raw.startDate,
    endDate: raw.isCurrent ? null : (raw.endDate ?? null),
    isCurrent: raw.isCurrent ?? false,
    summary: raw.summary,
    highlights: raw.highlights ?? [],
    technologies: (raw.technologies ?? []).map(mapTechnology),
  }
}

export interface RawSkillGroup {
  category: RawCategory
  skills: Array<{
    id: string
    name: string
    level?: number | null
    icon?: RawSanityImage | null
    categoryId: string
    featured?: boolean | null
    order?: number | null
  }>
}

export function mapSkillGroup(raw: RawSkillGroup): SkillGroup {
  return {
    category: mapCategory(raw.category),
    skills: raw.skills.map((skill): Skill => ({
      id: skill.id,
      name: skill.name,
      level: skill.level ?? undefined,
      icon: mapImage(skill.icon) ?? undefined,
      categoryId: skill.categoryId,
      featured: skill.featured ?? false,
      order: skill.order ?? 0,
    })),
  }
}

export interface RawEducation {
  id: string
  institution: string
  url?: string | null
  logo?: RawSanityImage | null
  degree: string
  field: string
  startDate: string
  endDate?: string | null
  grade?: string | null
  summary?: string | null
}

export function mapEducation(raw: RawEducation): Education {
  return {
    id: raw.id,
    institution: raw.institution,
    url: raw.url ?? undefined,
    logo: mapImage(raw.logo) ?? undefined,
    degree: raw.degree,
    field: raw.field,
    startDate: raw.startDate,
    endDate: raw.endDate ?? undefined,
    grade: raw.grade ?? undefined,
    summary: raw.summary ?? undefined,
  }
}

export interface RawCertification {
  id: string
  title: string
  issuer: string
  logo?: RawSanityImage | null
  issueDate: string
  expiryDate?: string | null
  credentialId?: string | null
  credentialUrl?: string | null
  skills?: string[] | null
}

export function mapCertification(raw: RawCertification): Certification {
  return {
    id: raw.id,
    title: raw.title,
    issuer: raw.issuer,
    logo: mapImage(raw.logo) ?? undefined,
    issueDate: raw.issueDate,
    expiryDate: raw.expiryDate ?? undefined,
    credentialId: raw.credentialId ?? undefined,
    credentialUrl: raw.credentialUrl ?? undefined,
    skills: raw.skills ?? [],
  }
}

export interface RawAchievement {
  id: string
  title: string
  date: string
  description: string
  url?: string | null
  image?: RawSanityImage | null
}

export function mapAchievement(raw: RawAchievement): Achievement {
  return {
    id: raw.id,
    title: raw.title,
    date: raw.date,
    description: raw.description,
    url: raw.url ?? undefined,
    image: mapImage(raw.image) ?? undefined,
  }
}

export interface RawTestimonial {
  id: string
  quote: string
  authorName: string
  authorRole: string
  authorCompany?: string | null
  avatar?: RawSanityImage | null
  linkedinUrl?: string | null
  relationship?: string | null
  featured?: boolean | null
  date?: string | null
}

export function mapTestimonial(raw: RawTestimonial): Testimonial {
  return {
    id: raw.id,
    quote: raw.quote,
    authorName: raw.authorName,
    authorRole: raw.authorRole,
    authorCompany: raw.authorCompany ?? undefined,
    avatar: mapImage(raw.avatar) ?? undefined,
    linkedinUrl: raw.linkedinUrl ?? undefined,
    relationship: raw.relationship ?? undefined,
    featured: raw.featured ?? false,
    date: raw.date ?? undefined,
  }
}

export interface RawNavigation {
  main?: Array<{
    label: string
    href: string
    external?: boolean | null
  }> | null
  footer?: Array<{
    label: string
    href: string
    external?: boolean | null
  }> | null
}

export function mapNavigation(raw: RawNavigation | null): Navigation | null {
  if (!raw) return null
  const mapItems = (items: RawNavigation["main"]) =>
    (items ?? []).map((item) => ({
      label: item.label,
      href: item.href,
      external: item.external ?? false,
    }))
  return { main: mapItems(raw.main), footer: mapItems(raw.footer) }
}

export interface RawSiteSettings {
  siteName: string
  siteUrl: string
  titleTemplate: string
  description: string
  keywords?: string[] | null
  defaultOgImage?: RawSanityImage | null
  locale?: string | null
}

export function mapSiteSettings(
  raw: RawSiteSettings | null
): SiteSettings | null {
  if (!raw) return null
  return {
    siteName: raw.siteName,
    siteUrl: raw.siteUrl,
    titleTemplate: raw.titleTemplate,
    description: raw.description,
    keywords: raw.keywords ?? [],
    defaultOgImage: mapImage(raw.defaultOgImage) ?? undefined,
    locale: raw.locale ?? "en_US",
  }
}

export interface RawResume {
  label: string
  file?: RawSanityFile | null
  updatedAt: string
}

export function mapResume(raw: RawResume | null): Resume | null {
  const file = mapFileAsset(raw?.file)
  if (!raw || !file) return null
  return { file, label: raw.label, updatedAt: raw.updatedAt }
}
