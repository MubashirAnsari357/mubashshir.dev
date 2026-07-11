import { Star } from "lucide-react"

import { GithubIcon } from "@/components/ds/brand-icons"
import { GlowCard } from "@/components/ds/glow-card"
import { Section } from "@/components/ds/section"
import { StatTile } from "@/components/ds/stat-tile"
import { Reveal } from "@/components/motion/reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger"
import {
  getContributionCalendar,
  getGithubStats,
  getLatestRepos,
} from "@/lib/github/client"
import { ContributionGraph } from "./contribution-graph"

export async function GithubSection() {
  const [stats, repos, calendar] = await Promise.all([
    getGithubStats(),
    getLatestRepos(4),
    getContributionCalendar(),
  ])

  if (!stats && !repos?.length && !calendar) return null

  return (
    <Section
      id="github"
      eyebrow="Open source"
      title={
        <>
          Life in <em className="font-display font-normal italic">commits</em>
        </>
      }
    >
      {calendar && (
        <Reveal>
          <div className="rounded-2xl p-6 card-shine">
            <p className="mb-4 font-mono text-xs text-muted-foreground">
              {calendar.total.toLocaleString("en-US")} contributions in the last
              year
            </p>
            <ContributionGraph calendar={calendar} />
          </div>
        </Reveal>
      )}

      {stats && (
        <StaggerGroup className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StaggerItem>
            <StatTile value={stats.publicRepos} label="Public repos" />
          </StaggerItem>
          <StaggerItem>
            <StatTile value={stats.totalStars} label="Stars earned" />
          </StaggerItem>
          <StaggerItem>
            <StatTile value={stats.followers} label="Followers" />
          </StaggerItem>
        </StaggerGroup>
      )}

      {repos && repos.length > 0 && (
        <StaggerGroup className="mt-4 grid gap-4 md:grid-cols-2">
          {repos.map((repo) => (
            <StaggerItem key={repo.name}>
              <GlowCard className="h-full">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 flex h-full flex-col p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-2 font-mono text-sm font-medium">
                      <GithubIcon className="size-4" />
                      {repo.name}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                      <Star className="size-3.5" />
                      {repo.stars.toLocaleString("en-US")}
                    </span>
                  </div>
                  {repo.description && (
                    <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                      {repo.description}
                    </p>
                  )}
                  {repo.language && (
                    <p className="mt-auto flex items-center gap-1.5 pt-3 font-mono text-xs text-muted-foreground">
                      <span
                        aria-hidden
                        className="size-2 rounded-full bg-brand"
                      />
                      {repo.language}
                    </p>
                  )}
                </a>
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </Section>
  )
}
