/**
 * Single source of truth for cache tag names. Imported by the content
 * services (cacheTag) and the revalidation webhook (revalidateTag) so the
 * two can never drift apart.
 */
export const tags = {
  profile: "content:profile",
  siteSettings: "content:site-settings",
  navigation: "content:navigation",
  socialLinks: "content:social-links",
  resume: "content:resume",
  experience: "content:experience",
  technology: "content:technology",
  project: "content:project",
  projectDetail: (slug: string) => `content:project:${slug}`,
  skill: "content:skill",
  category: "content:category",
  education: "content:education",
  certification: "content:certification",
  achievement: "content:achievement",
  post: "content:post",
  postDetail: (slug: string) => `content:post:${slug}`,
  testimonial: "content:testimonial",
  search: "content:search",
  github: "external:github",
} as const
