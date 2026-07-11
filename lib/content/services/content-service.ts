import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { tags } from "@/lib/content/cache-tags"
import { getContentRepository } from "@/lib/content/repository"

export async function listExperiences() {
  "use cache"
  cacheTag(tags.experience, tags.technology)
  cacheLife("days")
  return getContentRepository().listExperiences()
}

export async function listSkillGroups() {
  "use cache"
  cacheTag(tags.skill, tags.category)
  cacheLife("days")
  return getContentRepository().listSkillGroups()
}

export async function listTechnologies() {
  "use cache"
  cacheTag(tags.technology)
  cacheLife("days")
  return getContentRepository().listTechnologies()
}

export async function listEducation() {
  "use cache"
  cacheTag(tags.education)
  cacheLife("days")
  return getContentRepository().listEducation()
}

export async function listCertifications() {
  "use cache"
  cacheTag(tags.certification)
  cacheLife("days")
  return getContentRepository().listCertifications()
}

export async function listAchievements() {
  "use cache"
  cacheTag(tags.achievement)
  cacheLife("days")
  return getContentRepository().listAchievements()
}

export async function listTestimonials(featuredOnly = false) {
  "use cache"
  cacheTag(tags.testimonial)
  cacheLife("days")
  return getContentRepository().listTestimonials({ featuredOnly })
}
