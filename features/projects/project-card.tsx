import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { FallbackImage } from "@/components/ds/fallback-image"
import { GlowCard } from "@/components/ds/glow-card"
import { TechChip } from "@/components/ds/tech-chip"
import type { ProjectSummary } from "@/lib/content/domain"
import { cn, initials } from "@/lib/utils"

export const PROJECT_STATUS_LABEL = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
} as const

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
  const cover = project.coverImage

  // Without a cover the card is text-first: a mono eyebrow carries the weight
  // the image would have, so the layout never reserves an empty media box.
  const meta = cover
    ? []
    : [
        PROJECT_STATUS_LABEL[project.status],
        ...project.categories.map((category) => category.name),
      ]

  return (
    <GlowCard className={cn("h-full", className)}>
      <article className="flex h-full flex-col">
        {cover && (
          <div className="relative aspect-16/10 overflow-hidden">
            <FallbackImage
              src={cover.url}
              alt={cover.alt}
              fill
              fallbackText={initials(project.title)}
              placeholder={cover.blurDataURL ? "blur" : undefined}
              blurDataURL={cover.blurDataURL}
              sizes={
                featured
                  ? "(max-width: 768px) 100vw, 1152px"
                  : "(max-width: 768px) 100vw, 576px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
            />
          </div>
        )}
        <div
          className={cn(
            "relative z-10 flex flex-1 flex-col p-6",
            !cover && "p-7"
          )}
        >
          {meta.length > 0 && (
            <p className="mb-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              {meta.join(" · ")}
            </p>
          )}
          <div className="flex items-start justify-between gap-4">
            <h3
              className={cn(
                "text-title font-semibold tracking-tight",
                !cover && featured && "text-2xl md:text-3xl"
              )}
            >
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
          <p
            className={cn(
              "mt-2 text-sm text-pretty text-muted-foreground",
              !cover && "mt-3 max-w-2xl text-base"
            )}
          >
            {project.tagline}
          </p>
          <div
            className={cn(
              "mt-auto flex flex-wrap gap-1.5 pt-5",
              !cover && "border-t border-border pt-6"
            )}
          >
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
