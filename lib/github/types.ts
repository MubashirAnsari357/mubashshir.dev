export interface GithubStats {
  followers: number
  publicRepos: number
  totalStars: number
}

export interface GithubRepo {
  name: string
  description: string | null
  url: string
  stars: number
  language: string | null
  pushedAt: string
}

export interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface ContributionCalendar {
  total: number
  weeks: { days: ContributionDay[] }[]
}
