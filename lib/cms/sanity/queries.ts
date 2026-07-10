import { groq } from "next-sanity"

/**
 * All GROQ lives here, with explicit projections — no `*` leaks of Sanity
 * internals beyond what the mappers expect.
 */

/** Dereferenced asset metadata needed to build a domain Image. */
const IMAGE = /* groq */ `{
  asset,
  hotspot,
  crop,
  alt,
  caption,
  "meta": asset->{
    "lqip": metadata.lqip,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height,
    "aspectRatio": metadata.dimensions.aspectRatio
  }
}`

/** Rich text with inline images dereferenced for the mapper. */
const BLOCK_CONTENT = /* groq */ `[]{
  ...,
  _type == "customImage" => ${IMAGE}
}`

const TECHNOLOGY = /* groq */ `{
  "id": _id,
  name,
  "slug": slug.current,
  icon ${IMAGE},
  url,
  color
}`

const CATEGORY = /* groq */ `{
  "id": _id,
  name,
  "slug": slug.current,
  kind,
  description,
  "order": coalesce(orderRank, 0)
}`

const PROJECT_SUMMARY = /* groq */ `{
  "id": _id,
  title,
  "slug": slug.current,
  tagline,
  coverImage ${IMAGE},
  "technologies": technologies[]->{ name, "slug": slug.current },
  "categories": categories[]->${CATEGORY},
  tags,
  featured,
  status,
  githubUrl,
  demoUrl
}`

const POST_SUMMARY = /* groq */ `{
  "id": _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage ${IMAGE},
  "categories": categories[]->${CATEGORY},
  tags,
  publishedAt,
  featured,
  "wordCount": count(string::split(pt::text(body), " "))
}`

export const profileQuery = groq`*[_id == "profile"][0]{
  name,
  headline,
  shortBio,
  about ${BLOCK_CONTENT},
  avatar ${IMAGE},
  location,
  email,
  availability{ status, label, showInHero },
  "socialLinks": *[_id == "socialLinks"][0].links[]{ platform, label, url, handle }
}`

export const siteSettingsQuery = groq`*[_id == "siteSettings"][0]{
  siteName,
  siteUrl,
  titleTemplate,
  description,
  keywords,
  defaultOgImage ${IMAGE},
  locale
}`

export const navigationQuery = groq`*[_id == "navigation"][0]{
  main[]{ label, href, external },
  footer[]{ label, href, external }
}`

export const resumeQuery = groq`*[_id == "resume"][0]{
  label,
  "file": file.asset->{ url, originalFilename, mimeType, size },
  "updatedAt": _updatedAt
}`

export const experiencesQuery = groq`*[_type == "experience"]
  | order(isCurrent desc, startDate desc) {
  "id": _id,
  company,
  companyUrl,
  logo ${IMAGE},
  role,
  employmentType,
  workMode,
  location,
  startDate,
  endDate,
  isCurrent,
  summary,
  highlights,
  "technologies": technologies[]->${TECHNOLOGY}
}`

export const technologiesQuery = groq`*[_type == "technology"] | order(name asc) ${TECHNOLOGY}`

export const projectsQuery = groq`*[_type == "project"] | order(featured desc, orderRank asc, _createdAt desc) ${PROJECT_SUMMARY}`

export const featuredProjectsQuery = groq`*[_type == "project" && featured == true]
  | order(orderRank asc) [0...$limit] ${PROJECT_SUMMARY}`

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0]{
  "id": _id,
  title,
  "slug": slug.current,
  tagline,
  coverImage ${IMAGE},
  "gallery": gallery[]{
    _type,
    _type == "customImage" => ${IMAGE},
    _type == "videoEmbed" => { url, title }
  },
  problem ${BLOCK_CONTENT},
  solution ${BLOCK_CONTENT},
  features,
  architecture ${BLOCK_CONTENT},
  challenges ${BLOCK_CONTENT},
  lessons ${BLOCK_CONTENT},
  "technologies": technologies[]->${TECHNOLOGY},
  "categories": categories[]->${CATEGORY},
  tags,
  githubUrl,
  demoUrl,
  featured,
  status,
  startedAt,
  completedAt,
  "order": coalesce(orderRank, 0),
  seo{ metaTitle, metaDescription, ogImage ${IMAGE}, noIndex, canonicalUrl },
  "updatedAt": _updatedAt
}`

export const projectSlugsQuery = groq`*[_type == "project" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`

export const skillGroupsQuery = groq`*[_type == "category" && kind == "skill"]
  | order(orderRank asc) {
  "category": ${CATEGORY},
  "skills": *[_type == "skill" && category._ref == ^._id] | order(orderRank asc) {
    "id": _id,
    name,
    level,
    icon ${IMAGE},
    "categoryId": category._ref,
    featured,
    "order": coalesce(orderRank, 0)
  }
}[count(skills) > 0]`

export const educationQuery = groq`*[_type == "education"] | order(startDate desc) {
  "id": _id,
  institution,
  url,
  logo ${IMAGE},
  degree,
  field,
  startDate,
  endDate,
  grade,
  summary
}`

export const certificationsQuery = groq`*[_type == "certification"] | order(issueDate desc) {
  "id": _id,
  title,
  issuer,
  logo ${IMAGE},
  issueDate,
  expiryDate,
  credentialId,
  credentialUrl,
  skills
}`

export const achievementsQuery = groq`*[_type == "achievement"] | order(date desc) {
  "id": _id,
  title,
  date,
  description,
  url,
  image ${IMAGE}
}`

export const testimonialsQuery = groq`*[_type == "testimonial" && ($featuredOnly == false || featured == true)]
  | order(coalesce(date, "1970-01-01") desc) {
  "id": _id,
  quote,
  authorName,
  authorRole,
  authorCompany,
  avatar ${IMAGE},
  linkedinUrl,
  relationship,
  featured,
  date
}`

// NB: the param is $tagFilter, not $tag — "tag" is a reserved fetch-option
// key in @sanity/client and may not be used as a GROQ parameter name.
export const postsQuery = groq`*[_type == "post"
  && ($categorySlug == null || $categorySlug in categories[]->slug.current)
  && ($tagFilter == null || $tagFilter in tags)]
  | order(publishedAt desc) [0...$limit] ${POST_SUMMARY}`

export const featuredPostsQuery = groq`*[_type == "post" && featured == true] | order(publishedAt desc) [0...$limit] ${POST_SUMMARY}`

export const postBySlugQuery = groq`*[_type == "post" && slug.current == $slug][0]{
  "id": _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage ${IMAGE},
  body ${BLOCK_CONTENT},
  "categories": categories[]->${CATEGORY},
  tags,
  publishedAt,
  featured,
  seo{ metaTitle, metaDescription, ogImage ${IMAGE}, noIndex, canonicalUrl },
  "updatedAt": _updatedAt
}`

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }`

export const categoriesQuery = groq`*[_type == "category" && kind == $kind] | order(orderRank asc) ${CATEGORY}`

export const searchDocumentsQuery = groq`{
  "projects": *[_type == "project"] | order(featured desc, orderRank asc) {
    "id": _id,
    title,
    "subtitle": tagline,
    "slug": slug.current,
    tags
  },
  "posts": *[_type == "post"] | order(publishedAt desc) {
    "id": _id,
    title,
    "subtitle": excerpt,
    "slug": slug.current,
    tags
  }
}`
