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

/**
 * The CMS port. The service layer (and therefore the UI) depends only on
 * this interface — swapping Sanity for another CMS means writing one new
 * implementation and changing `getContentRepository()`.
 */
export interface ContentRepository {
  getProfile(): Promise<Profile | null>
  getSiteSettings(): Promise<SiteSettings | null>
  getNavigation(): Promise<Navigation | null>
  getResume(): Promise<Resume | null>

  /** Ordered by startDate descending. */
  listExperiences(): Promise<Experience[]>
  listTechnologies(): Promise<Technology[]>

  /** Ordered by manual order, featured first. */
  listProjects(): Promise<ProjectSummary[]>
  listFeaturedProjects(limit: number): Promise<ProjectSummary[]>
  getProjectBySlug(slug: string): Promise<Project | null>
  listProjectSlugs(): Promise<SlugEntry[]>

  listSkillGroups(): Promise<SkillGroup[]>
  listEducation(): Promise<Education[]>
  listCertifications(): Promise<Certification[]>
  listAchievements(): Promise<Achievement[]>
  listTestimonials(opts?: { featuredOnly?: boolean }): Promise<Testimonial[]>

  /** Ordered by publishedAt descending. */
  listPosts(opts?: {
    categorySlug?: string
    tag?: string
    limit?: number
  }): Promise<PostSummary[]>
  listFeaturedPosts(limit: number): Promise<PostSummary[]>
  getPostBySlug(slug: string): Promise<Post | null>
  listPostSlugs(): Promise<SlugEntry[]>

  listCategories(kind: CategoryKind): Promise<Category[]>

  /** Projects + posts + static pages — command palette index. */
  getSearchDocuments(): Promise<SearchDocument[]>
}
