import { achievement } from "./documents/achievement"
import { category } from "./documents/category"
import { certification } from "./documents/certification"
import { education } from "./documents/education"
import { experience } from "./documents/experience"
import { navigation } from "./documents/navigation"
import { post } from "./documents/post"
import { profile } from "./documents/profile"
import { project } from "./documents/project"
import { resume } from "./documents/resume"
import { siteSettings } from "./documents/site-settings"
import { skill } from "./documents/skill"
import { socialLinks } from "./documents/social-links"
import { technology } from "./documents/technology"
import { testimonial } from "./documents/testimonial"
import { availability } from "./objects/availability"
import { blockContent } from "./objects/block-content"
import { customImage } from "./objects/custom-image"
import { navItem } from "./objects/nav-item"
import { seo } from "./objects/seo"
import { socialLink } from "./objects/social-link"
import { videoEmbed } from "./objects/video-embed"

export const schemaTypes = [
  // objects
  availability,
  blockContent,
  customImage,
  navItem,
  seo,
  socialLink,
  videoEmbed,
  // singletons
  profile,
  siteSettings,
  navigation,
  socialLinks,
  resume,
  // documents
  experience,
  technology,
  project,
  skill,
  category,
  education,
  certification,
  achievement,
  post,
  testimonial,
]
