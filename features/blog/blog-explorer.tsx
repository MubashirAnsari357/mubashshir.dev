"use client"

import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { FileSearch } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Category, PostSummary } from "@/lib/content/domain"
import { PostRow } from "./post-row"

interface BlogExplorerProps {
  posts: PostSummary[]
  categories: Category[]
}

/**
 * Client-side category filter over the cached post list. Initial state from
 * useSearchParams (mount inside <Suspense>); updates via replaceState.
 */
export function BlogExplorer({ posts, categories }: BlogExplorerProps) {
  const searchParams = useSearchParams()
  const [category, setCategory] = useState(
    () => searchParams.get("category") ?? ""
  )

  useEffect(() => {
    const params = new URLSearchParams()
    if (category) params.set("category", category)
    const search = params.toString()
    window.history.replaceState(
      null,
      "",
      search ? `?${search}` : window.location.pathname
    )
  }, [category])

  const filtered = useMemo(
    () =>
      category
        ? posts.filter((post) =>
            post.categories.some((entry) => entry.slug === category)
          )
        : posts,
    [posts, category]
  )

  return (
    <div>
      {categories.length > 0 && (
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
      )}

      {filtered.length > 0 ? (
        <div className="mt-6 divide-y divide-border">
          {filtered.map((post) => (
            <PostRow key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <Empty className="mt-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileSearch />
            </EmptyMedia>
            <EmptyTitle>Nothing here yet</EmptyTitle>
            <EmptyDescription>
              No posts in this category so far.
            </EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" onClick={() => setCategory("")}>
            Show all posts
          </Button>
        </Empty>
      )}
    </div>
  )
}
