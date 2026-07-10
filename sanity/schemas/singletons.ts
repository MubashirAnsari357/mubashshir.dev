/**
 * Singleton document types: exactly one instance each, pinned in the desk
 * structure under a fixed document ID (= the type name). Shared by the
 * structure, config (action filtering), and the seed script.
 */
export const SINGLETONS = [
  "profile",
  "siteSettings",
  "navigation",
  "socialLinks",
  "resume",
] as const

export type SingletonType = (typeof SINGLETONS)[number]

export const SINGLETON_TYPES = new Set<string>(SINGLETONS)
