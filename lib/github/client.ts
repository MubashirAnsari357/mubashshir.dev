import "server-only"

import { cacheLife, cacheTag } from "next/cache"

import { env } from "@/config/env"
import { tags } from "@/lib/content/cache-tags"
import type {
  ContributionCalendar,
  ContributionDay,
  GithubRepo,
  GithubStats,
} from "./types"

/**
 * GitHub is a separate bounded context from the CMS. Everything here is
 * cached hourly (~72 requests/day vs the 5,000/hr authenticated limit) and
 * fails soft: any error or missing config returns null and the section
 * simply doesn't render.
 */

const API = "https://api.github.com"

function githubHeaders() {
  return {
    Accept: "application/vnd.github+json",
    ...(env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${env.GITHUB_TOKEN}` }
      : {}),
  }
}

interface RestUser {
  followers: number
  public_repos: number
}

interface RestRepo {
  name: string
  description: string | null
  html_url: string
  stargazers_count: number
  language: string | null
  pushed_at: string
  fork: boolean
}

export async function getGithubStats(): Promise<GithubStats | null> {
  "use cache"
  cacheTag(tags.github)
  cacheLife("hours")

  const username = env.GITHUB_USERNAME
  if (!username) return null
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${API}/users/${username}`, { headers: githubHeaders() }),
      fetch(`${API}/users/${username}/repos?per_page=100&type=owner`, {
        headers: githubHeaders(),
      }),
    ])
    if (!userRes.ok || !reposRes.ok) return null
    const user = (await userRes.json()) as RestUser
    const repos = (await reposRes.json()) as RestRepo[]
    return {
      followers: user.followers,
      publicRepos: user.public_repos,
      totalStars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    }
  } catch {
    return null
  }
}

export async function getLatestRepos(
  limit: number
): Promise<GithubRepo[] | null> {
  "use cache"
  cacheTag(tags.github)
  cacheLife("hours")

  const username = env.GITHUB_USERNAME
  if (!username) return null
  try {
    const res = await fetch(
      `${API}/users/${username}/repos?sort=pushed&per_page=${limit * 2}&type=owner`,
      { headers: githubHeaders() }
    )
    if (!res.ok) return null
    const repos = (await res.json()) as RestRepo[]
    return repos
      .filter((repo) => !repo.fork)
      .slice(0, limit)
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.html_url,
        stars: repo.stargazers_count,
        language: repo.language,
        pushedAt: repo.pushed_at,
      }))
  } catch {
    return null
  }
}

const LEVEL_MAP: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

interface GraphQlCalendar {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number
          weeks: Array<{
            contributionDays: Array<{
              date: string
              contributionCount: number
              contributionLevel: string
            }>
          }>
        }
      }
    }
  }
}

export async function getContributionCalendar(): Promise<ContributionCalendar | null> {
  "use cache"
  cacheTag(tags.github)
  cacheLife("hours")

  const username = env.GITHUB_USERNAME
  // The GraphQL API requires authentication.
  if (!username || !env.GITHUB_TOKEN) return null
  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...githubHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login: String!) {
          user(login: $login) {
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks { contributionDays { date contributionCount contributionLevel } }
              }
            }
          }
        }`,
        variables: { login: username },
      }),
    })
    if (!res.ok) return null
    const json = (await res.json()) as GraphQlCalendar
    const calendar =
      json.data?.user?.contributionsCollection?.contributionCalendar
    if (!calendar) return null
    return {
      total: calendar.totalContributions,
      weeks: calendar.weeks.map((week) => ({
        days: week.contributionDays.map((day) => ({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        })),
      })),
    }
  } catch {
    return null
  }
}
