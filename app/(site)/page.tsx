import { notFound } from "next/navigation"

import { AboutPreview } from "@/features/about/about-preview"
import { LatestPosts } from "@/features/blog/latest-posts"
import { ContactCta } from "@/features/contact/contact-cta"
import { ExperienceTimeline } from "@/features/experience/experience-timeline"
// import { GithubSection } from "@/features/github/github-section"
import { Hero } from "@/features/hero/hero"
import { FeaturedProjects } from "@/features/projects/featured-projects"
import { Skills } from "@/features/skills/skills"
import { Testimonials } from "@/features/testimonials/testimonials"
import { getProfile, getResume } from "@/lib/content/services/profile-service"

export default async function HomePage() {
  const [profile, resume] = await Promise.all([getProfile(), getResume()])
  if (!profile) notFound()

  return (
    <>
      <Hero profile={profile} resume={resume} />
      <FeaturedProjects />
      <ExperienceTimeline />
      <Skills />
      <AboutPreview />
      {/* GitHub commits + contribution graph — hidden for now */}
      {/* <GithubSection /> */}
      <Testimonials />
      <LatestPosts />
      <ContactCta />
    </>
  )
}
