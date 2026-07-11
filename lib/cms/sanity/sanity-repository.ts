import type {
  Achievement,
  Category,
  CategoryKind,
  Certification,
  Education,
  Experience,
  Navigation,
  Post,
  PostSummary,
  Profile,
  Project,
  ProjectSummary,
  Resume,
  SearchDocument,
  SiteSettings,
  SkillGroup,
  SlugEntry,
  Technology,
  Testimonial,
} from "@/lib/content/domain"
import type { ContentRepository } from "@/lib/content/ports/content-repository"
import { sanityClient } from "./client"
import {
  mapAchievement,
  mapCategories,
  mapCertification,
  mapEducation,
  mapExperience,
  mapNavigation,
  mapResume,
  mapSiteSettings,
  mapSkillGroup,
  mapTechnology,
  mapTestimonial,
  type RawAchievement,
  type RawCategory,
  type RawCertification,
  type RawEducation,
  type RawExperience,
  type RawNavigation,
  type RawResume,
  type RawSiteSettings,
  type RawSkillGroup,
  type RawTechnology,
  type RawTestimonial,
} from "./mappers/misc"
import {
  mapPost,
  mapPostSummary,
  type RawPost,
  type RawPostSummary,
} from "./mappers/post"
import { mapProfile, type RawProfile } from "./mappers/profile"
import {
  mapProject,
  mapProjectSummary,
  type RawProject,
  type RawProjectSummary,
} from "./mappers/project"
import {
  achievementsQuery,
  categoriesQuery,
  certificationsQuery,
  educationQuery,
  experiencesQuery,
  featuredPostsQuery,
  featuredProjectsQuery,
  navigationQuery,
  postBySlugQuery,
  postSlugsQuery,
  postsQuery,
  profileQuery,
  projectBySlugQuery,
  projectSlugsQuery,
  projectsQuery,
  resumeQuery,
  searchDocumentsQuery,
  siteSettingsQuery,
  skillGroupsQuery,
  technologiesQuery,
  testimonialsQuery,
} from "./queries"

class SanityContentRepository implements ContentRepository {
  async getProfile(): Promise<Profile | null> {
    const raw = await sanityClient.fetch<RawProfile | null>(profileQuery)
    return mapProfile(raw)
  }

  async getSiteSettings(): Promise<SiteSettings | null> {
    const raw = await sanityClient.fetch<RawSiteSettings | null>(
      siteSettingsQuery
    )
    return mapSiteSettings(raw)
  }

  async getNavigation(): Promise<Navigation | null> {
    const raw = await sanityClient.fetch<RawNavigation | null>(navigationQuery)
    return mapNavigation(raw)
  }

  async getResume(): Promise<Resume | null> {
    const raw = await sanityClient.fetch<RawResume | null>(resumeQuery)
    return mapResume(raw)
  }

  async listExperiences(): Promise<Experience[]> {
    const raw = await sanityClient.fetch<RawExperience[]>(experiencesQuery)
    return raw.map(mapExperience)
  }

  async listTechnologies(): Promise<Technology[]> {
    const raw = await sanityClient.fetch<RawTechnology[]>(technologiesQuery)
    return raw.map(mapTechnology)
  }

  async listProjects(): Promise<ProjectSummary[]> {
    const raw = await sanityClient.fetch<RawProjectSummary[]>(projectsQuery)
    return raw.map(mapProjectSummary)
  }

  async listFeaturedProjects(limit: number): Promise<ProjectSummary[]> {
    const raw = await sanityClient.fetch<RawProjectSummary[]>(
      featuredProjectsQuery,
      { limit }
    )
    return raw.map(mapProjectSummary)
  }

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const raw = await sanityClient.fetch<RawProject | null>(
      projectBySlugQuery,
      {
        slug,
      }
    )
    return mapProject(raw)
  }

  async listProjectSlugs(): Promise<SlugEntry[]> {
    return sanityClient.fetch<SlugEntry[]>(projectSlugsQuery)
  }

  async listSkillGroups(): Promise<SkillGroup[]> {
    const raw = await sanityClient.fetch<RawSkillGroup[]>(skillGroupsQuery)
    return raw.map(mapSkillGroup)
  }

  async listEducation(): Promise<Education[]> {
    const raw = await sanityClient.fetch<RawEducation[]>(educationQuery)
    return raw.map(mapEducation)
  }

  async listCertifications(): Promise<Certification[]> {
    const raw =
      await sanityClient.fetch<RawCertification[]>(certificationsQuery)
    return raw.map(mapCertification)
  }

  async listAchievements(): Promise<Achievement[]> {
    const raw = await sanityClient.fetch<RawAchievement[]>(achievementsQuery)
    return raw.map(mapAchievement)
  }

  async listTestimonials(opts?: {
    featuredOnly?: boolean
  }): Promise<Testimonial[]> {
    const raw = await sanityClient.fetch<RawTestimonial[]>(testimonialsQuery, {
      featuredOnly: opts?.featuredOnly ?? false,
    })
    return raw.map(mapTestimonial)
  }

  async listPosts(opts?: {
    categorySlug?: string
    tag?: string
    limit?: number
  }): Promise<PostSummary[]> {
    const raw = await sanityClient.fetch<RawPostSummary[]>(postsQuery, {
      categorySlug: opts?.categorySlug ?? null,
      tagFilter: opts?.tag ?? null,
      limit: opts?.limit ?? 1000,
    })
    return raw.map(mapPostSummary)
  }

  async listFeaturedPosts(limit: number): Promise<PostSummary[]> {
    const raw = await sanityClient.fetch<RawPostSummary[]>(featuredPostsQuery, {
      limit,
    })
    return raw.map(mapPostSummary)
  }

  async getPostBySlug(slug: string): Promise<Post | null> {
    const raw = await sanityClient.fetch<RawPost | null>(postBySlugQuery, {
      slug,
    })
    return mapPost(raw)
  }

  async listPostSlugs(): Promise<SlugEntry[]> {
    return sanityClient.fetch<SlugEntry[]>(postSlugsQuery)
  }

  async listCategories(kind: CategoryKind): Promise<Category[]> {
    const raw = await sanityClient.fetch<RawCategory[]>(categoriesQuery, {
      kind,
    })
    return mapCategories(raw)
  }

  async getSearchDocuments(): Promise<SearchDocument[]> {
    const raw = await sanityClient.fetch<{
      projects: Array<{
        id: string
        title: string
        subtitle?: string | null
        slug: string
        tags?: string[] | null
      }>
      posts: Array<{
        id: string
        title: string
        subtitle?: string | null
        slug: string
        tags?: string[] | null
      }>
    }>(searchDocumentsQuery)

    return [
      ...raw.projects.map((project): SearchDocument => ({
        id: project.id,
        type: "project",
        title: project.title,
        subtitle: project.subtitle ?? undefined,
        url: `/projects/${project.slug}`,
        keywords: project.tags ?? [],
      })),
      ...raw.posts.map((post): SearchDocument => ({
        id: post.id,
        type: "post",
        title: post.title,
        subtitle: post.subtitle ?? undefined,
        url: `/blog/${post.slug}`,
        keywords: post.tags ?? [],
      })),
    ]
  }
}

/** Module singleton — referenced at module scope by the service layer. */
export const sanityRepository: ContentRepository = new SanityContentRepository()
