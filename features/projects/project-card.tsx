import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { FallbackImage } from "@/components/ds/fallback-image"
import { GlowCard } from "@/components/ds/glow-card"
import { TechChip } from "@/components/ds/tech-chip"
import type { ProjectSummary } from "@/lib/content/domain"
import { cn, initials } from "@/lib/utils"

interface ProjectCardProps {
  project: ProjectSummary
  /** Larger cover treatment for featured slots. */
  featured?: boolean
  className?: string
}

export function ProjectCard({
  project,
  featured,
  className,
}: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 4)
  const extraCount = project.technologies.length - visibleTech.length

  return (
    <GlowCard className={cn("h-full", className)}>
      <article className="flex h-full flex-col">
        {project.coverImage && (
          <div className="relative aspect-16/10 overflow-hidden">
            <FallbackImage
              src={project.coverImage.url}
              alt={project.coverImage.alt}
              fill
              fallbackText={initials(project.title)}
              placeholder={project.coverImage.blurDataURL ? "blur" : undefined}
              blurDataURL={project.coverImage.blurDataURL}
              sizes={
                featured
                  ? "(max-width: 768px) 100vw, 1152px"
                  : "(max-width: 768px) 100vw, 576px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
            />
          </div>
        )}
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-title font-semibold tracking-tight">
              <Link
                href={`/projects/${project.slug}`}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {project.title}
              </Link>
            </h3>
            <ArrowUpRight
              aria-hidden
              className="size-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
            />
          </div>
          <p className="mt-2 text-sm text-pretty text-muted-foreground">
            {project.tagline}
          </p>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {visibleTech.map((tech) => (
              <TechChip key={tech.slug} label={tech.name} />
            ))}
            {extraCount > 0 && <TechChip label={`+${extraCount}`} />}
          </div>
        </div>
      </article>
    </GlowCard>
  )
}
