import { sanityRepository } from "@/lib/cms/sanity/sanity-repository"
import type { ContentRepository } from "./ports/content-repository"

/**
 * THE swap point. To migrate CMS: implement ContentRepository in
 * lib/cms/<new-cms>/ and return it here. Nothing else changes.
 */
export function getContentRepository(): ContentRepository {
  return sanityRepository
}
