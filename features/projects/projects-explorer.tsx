"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { AnimatePresence, m } from "motion/react"
import { SearchX } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Kbd } from "@/components/ui/kbd"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Category, ProjectSummary } from "@/lib/content/domain"
import { ProjectCard } from "./project-card"

interface ProjectsExplorerProps {
  projects: ProjectSummary[]
  categories: Category[]
}

/**
 * Client-side search + category filter over the cached project list.
 * Initial state comes from useSearchParams (mount it inside <Suspense>);
 * updates go through history.replaceState — no server round-trips, and the
 * page shell stays fully prerendered.
 */
export function ProjectsExplorer({
  projects,
  categories,
}: ProjectsExplorerProps) {
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "")
  const [category, setCategory] = useState(
    () => searchParams.get("category") ?? ""
  )

  useEffect(() => {
    const params = new URLSearchParams()
    if (query) params.set("q", query)
    if (category) params.set("category", category)
    const search = params.toString()
    window.history.replaceState(
      null,
      "",
      search ? `?${search}` : window.location.pathname
    )
  }, [query, category])

  // `/` focuses search (unless typing elsewhere).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey)
        return
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return
      }
      event.preventDefault()
      document.getElementById("project-search")?.focus()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((project) => {
      if (category && !project.categories.some((c) => c.slug === category)) {
        return false
      }
      if (!q) return true
      const haystack = [
        project.title,
        project.tagline,
        ...project.tags,
        ...project.technologies.map((tech) => tech.name),
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [projects, query, category])

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-xs">
          <Input
            id="project-search"
            type="search"
            placeholder="Search projects…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search projects"
            className="pr-10"
          />
          <Kbd className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2">
            /
          </Kbd>
        </div>

        <ToggleGroup
          value={category ? [category] : []}
          onValueChange={(value: string[]) => setCategory(value[0] ?? "")}
          aria-label="Filter by category"
          className="flex-wrap justify-start"
        >
          {categories.map((entry) => (
            <ToggleGroupItem
              key={entry.id}
              value={entry.slug}
              className="rounded-full px-3 font-mono text-xs"
            >
              {entry.name}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <p
        aria-live="polite"
        className="mt-6 font-mono text-xs text-muted-foreground"
      >
        {filtered.length} project{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((project, index) => (
              <m.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className={
                  project.featured && index < 2 && !query && !category
                    ? "md:col-span-2"
                    : undefined
                }
              >
                <ProjectCard
                  project={project}
                  featured={project.featured && index < 2}
                />
              </m.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <Empty className="mt-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>No projects found</EmptyTitle>
            <EmptyDescription>
              Nothing matches those filters. Try a different search.
            </EmptyDescription>
          </EmptyHeader>
          <Button
            variant="outline"
            onClick={() => {
              setQuery("")
              setCategory("")
            }}
          >
            Clear filters
          </Button>
        </Empty>
      )}
    </div>
  )
}
