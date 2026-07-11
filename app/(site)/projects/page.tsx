import { Suspense } from "react"
import type { Metadata } from "next"

import { Container } from "@/components/ds/container"
import { ProjectGridSkeleton } from "@/components/ds/skeletons"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { ProjectsExplorer } from "@/features/projects/projects-explorer"
import {
  listProjectCategories,
  listProjects,
} from "@/lib/content/services/project-service"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects and case studies — problems, solutions, architecture, and lessons learned.",
  alternates: { canonical: "/projects" },
}

export default async function ProjectsPage() {
  const [projects, categories] = await Promise.all([
    listProjects(),
    listProjectCategories(),
  ])

  return (
    <>
      <header className="relative overflow-hidden pt-40 pb-12 md:pb-16">
        <div aria-hidden className="absolute inset-0 bg-aurora" />
        <Container className="relative">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            <span aria-hidden className="h-px w-6 bg-brand" />
            Projects
          </p>
          <h1 className="mt-4 text-display-lg font-semibold tracking-tight">
            <TextReveal text="Work I stand" />{" "}
            <em className="font-display font-normal italic">
              <TextReveal text="behind" delay={0.2} />
            </em>
          </h1>
          <p className="mt-4 max-w-[52ch] text-body-lg text-pretty text-muted-foreground">
            Case studies with the parts that usually get left out — the problem,
            the architecture, and what went wrong along the way.
          </p>
        </Container>
      </header>
      <Container className="pb-24">
        <Reveal>
          {/* Suspense: the explorer reads useSearchParams for deep links. */}
          <Suspense fallback={<ProjectGridSkeleton />}>
            <ProjectsExplorer projects={projects} categories={categories} />
          </Suspense>
        </Reveal>
      </Container>
    </>
  )
}
