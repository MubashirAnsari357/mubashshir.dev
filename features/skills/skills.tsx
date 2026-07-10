import {
  Cloud,
  Code2,
  Database,
  Layers,
  Wrench,
  type LucideIcon,
} from "lucide-react"

import { BentoGrid } from "@/components/ds/bento-grid"
import { GlowCard } from "@/components/ds/glow-card"
import { Marquee } from "@/components/ds/marquee"
import { Section } from "@/components/ds/section"
import { TechChip } from "@/components/ds/tech-chip"
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger"
import {
  listSkillGroups,
  listTechnologies,
} from "@/lib/content/services/content-service"
import { cn } from "@/lib/utils"

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  frontend: Code2,
  backend: Layers,
  database: Database,
  "devops-cloud": Cloud,
  tools: Wrench,
}

/** Bento spans for up to 6 categories: 6+6, then 4+4+4. */
const SPANS = [
  "md:col-span-3 lg:col-span-6",
  "md:col-span-3 lg:col-span-6",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-2 lg:col-span-4",
  "md:col-span-6 lg:col-span-12",
]

export async function Skills() {
  const [groups, technologies] = await Promise.all([
    listSkillGroups(),
    listTechnologies(),
  ])
  if (groups.length === 0) return null

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          Tools of the{" "}
          <em className="font-display font-normal italic">trade</em>
        </>
      }
    >
      <StaggerGroup>
        <BentoGrid>
          {groups.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.category.slug] ?? Layers
            return (
              <StaggerItem
                key={group.category.id}
                className={cn(SPANS[index % SPANS.length])}
              >
                <GlowCard className="h-full">
                  <div className="relative z-10 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 items-center justify-center rounded-lg bg-brand-muted text-brand">
                        <Icon className="size-4.5" />
                      </span>
                      <h3 className="font-semibold tracking-tight">
                        {group.category.name}
                      </h3>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <TechChip key={skill.id} label={skill.name} />
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            )
          })}
        </BentoGrid>
      </StaggerGroup>

      {technologies.length > 0 && (
        <Marquee className="mt-14" duration="60s">
          {technologies.map((tech) => (
            <span
              key={tech.id}
              className="font-mono text-sm whitespace-nowrap text-muted-foreground/60"
            >
              {tech.name}
            </span>
          ))}
        </Marquee>
      )}
    </Section>
  )
}
