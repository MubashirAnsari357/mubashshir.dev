import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Section } from "@/components/ds/section"
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger"
import { Reveal } from "@/components/motion/reveal"
import { listFeaturedProjects } from "@/lib/content/services/project-service"
import { ProjectCard } from "./project-card"

export async function FeaturedProjects() {
  const projects = await listFeaturedProjects(2)
  if (projects.length === 0) return null

  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title={
        <>
          Things I&apos;ve{" "}
          <em className="font-display font-normal italic">built</em>
        </>
      }
      description="A few projects I'm proud of — case studies included."
    >
      <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <StaggerItem key={project.id}>
            <ProjectCard project={project} featured />
          </StaggerItem>
        ))}
      </StaggerGroup>
      <Reveal className="mt-10">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          View all projects
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </Section>
  )
}
