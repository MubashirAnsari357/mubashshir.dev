import { FallbackImage } from "@/components/ds/fallback-image"
import { Section } from "@/components/ds/section"
import { TechChip } from "@/components/ds/tech-chip"
import { Reveal } from "@/components/motion/reveal"
import { TimelineTrack } from "@/components/motion/timeline-track"
import { listExperiences } from "@/lib/content/services/content-service"

function formatRange(
  startDate: string,
  endDate: string | null,
  isCurrent: boolean
) {
  const format = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    })
  return `${format(startDate)} — ${isCurrent || !endDate ? "Present" : format(endDate)}`
}

export async function ExperienceTimeline() {
  const experiences = await listExperiences()
  if (experiences.length === 0) return null

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Where I&apos;ve{" "}
          <em className="font-display font-normal italic">worked</em>
        </>
      }
    >
      <TimelineTrack railClassName="left-[5px] md:left-[7px]">
        <ol className="space-y-12">
          {experiences.map((experience) => (
            <li key={experience.id} className="relative pl-8 md:pl-12">
              {/* Node dot on the rail */}
              <span
                aria-hidden
                className="absolute top-1.5 left-0 flex size-3 items-center justify-center rounded-full border border-border bg-background md:size-4"
              >
                <span className="size-1.5 rounded-full bg-brand md:size-2" />
              </span>
              <Reveal>
                <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                  {formatRange(
                    experience.startDate,
                    experience.endDate,
                    experience.isCurrent
                  )}
                  {experience.workMode ? ` · ${experience.workMode}` : ""}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  {experience.logo && (
                    <FallbackImage
                      src={experience.logo.url}
                      alt=""
                      width={40}
                      height={40}
                      fallbackText={experience.company[0]?.toUpperCase()}
                      fallbackClassName="text-base"
                      className="size-10 rounded-lg border border-border object-cover grayscale transition-[filter] duration-300 hover:grayscale-0"
                    />
                  )}
                  <div>
                    <h3 className="text-title font-semibold tracking-tight">
                      {experience.role}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {experience.companyUrl ? (
                        <a
                          href={experience.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-foreground"
                        >
                          {experience.company}
                        </a>
                      ) : (
                        experience.company
                      )}
                      {experience.location ? ` · ${experience.location}` : ""}
                    </p>
                  </div>
                </div>
                <p className="mt-4 max-w-2xl text-[0.9375rem] text-pretty text-muted-foreground">
                  {experience.summary}
                </p>
                {experience.highlights.length > 0 && (
                  <ul className="mt-4 max-w-2xl space-y-2">
                    {experience.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm text-muted-foreground"
                      >
                        <span
                          aria-hidden
                          className="mt-2 size-1 shrink-0 rounded-full bg-brand/60"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
                {experience.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {experience.technologies.map((tech) => (
                      <TechChip key={tech.id} label={tech.name} />
                    ))}
                  </div>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </TimelineTrack>
    </Section>
  )
}
