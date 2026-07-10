import { Award, ExternalLink } from "lucide-react"

import { FallbackImage } from "@/components/ds/fallback-image"

import { GlowCard } from "@/components/ds/glow-card"
import { Section } from "@/components/ds/section"
import { Reveal } from "@/components/motion/reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger"
import {
  listAchievements,
  listCertifications,
  listEducation,
} from "@/lib/content/services/content-service"

function formatYear(iso: string) {
  return new Date(iso).getFullYear()
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  })
}

export async function Credentials() {
  const [education, certifications, achievements] = await Promise.all([
    listEducation(),
    listCertifications(),
    listAchievements(),
  ])

  if (!education.length && !certifications.length && !achievements.length) {
    return null
  }

  return (
    <>
      {education.length > 0 && (
        <Section
          id="education"
          eyebrow="Education"
          title={
            <>
              Where it{" "}
              <em className="font-display font-normal italic">started</em>
            </>
          }
        >
          <StaggerGroup className="grid gap-4 md:grid-cols-2">
            {education.map((entry) => (
              <StaggerItem key={entry.id}>
                <GlowCard className="h-full">
                  <div className="relative z-10 flex gap-4 p-6">
                    {entry.logo && (
                      <FallbackImage
                        src={entry.logo.url}
                        alt=""
                        width={44}
                        height={44}
                        fallbackText={entry.institution[0]?.toUpperCase()}
                        fallbackClassName="text-base"
                        className="size-11 shrink-0 rounded-lg border border-border object-cover"
                      />
                    )}
                    <div>
                      <p className="font-mono text-xs text-muted-foreground">
                        {formatYear(entry.startDate)} —{" "}
                        {entry.endDate ? formatYear(entry.endDate) : "Present"}
                      </p>
                      <h3 className="mt-1 font-semibold tracking-tight">
                        {entry.degree}, {entry.field}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {entry.url ? (
                          <a
                            href={entry.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-foreground"
                          >
                            {entry.institution}
                          </a>
                        ) : (
                          entry.institution
                        )}
                        {entry.grade ? ` · ${entry.grade}` : ""}
                      </p>
                      {entry.summary && (
                        <p className="mt-3 text-sm text-pretty text-muted-foreground">
                          {entry.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Section>
      )}

      {certifications.length > 0 && (
        <Section
          id="certifications"
          eyebrow="Certifications"
          title={
            <>
              Proof of <em className="font-display font-normal italic">work</em>
            </>
          }
        >
          <StaggerGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification) => (
              <StaggerItem key={certification.id}>
                <GlowCard className="h-full">
                  <div className="relative z-10 flex h-full flex-col p-6">
                    <p className="font-mono text-xs text-muted-foreground">
                      {formatDate(certification.issueDate)}
                      {certification.expiryDate
                        ? ` → ${formatDate(certification.expiryDate)}`
                        : ""}
                    </p>
                    <h3 className="mt-2 font-semibold tracking-tight text-balance">
                      {certification.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {certification.issuer}
                    </p>
                    {certification.credentialUrl && (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                      >
                        Verify credential
                        <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Section>
      )}

      {achievements.length > 0 && (
        <Section
          id="achievements"
          eyebrow="Achievements"
          title={
            <>
              Moments worth{" "}
              <em className="font-display font-normal italic">keeping</em>
            </>
          }
        >
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.id} delay={index * 0.05}>
                <div className="flex gap-4 border-b border-border pb-6">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-muted text-brand">
                    <Award className="size-4.5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-muted-foreground">
                      {formatDate(achievement.date)}
                    </p>
                    <h3 className="mt-1 font-semibold tracking-tight">
                      {achievement.url ? (
                        <a
                          href={achievement.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-brand"
                        >
                          {achievement.title}
                        </a>
                      ) : (
                        achievement.title
                      )}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-pretty text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
