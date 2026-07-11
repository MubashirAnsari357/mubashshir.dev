import { Suspense } from "react"
import type { Metadata } from "next"

import { Container } from "@/components/ds/container"
import { PostListSkeleton } from "@/components/ds/skeletons"
import { Reveal } from "@/components/motion/reveal"
import { BlogExplorer } from "@/features/blog/blog-explorer"
import {
  listBlogCategories,
  listPosts,
} from "@/lib/content/services/post-service"
import { TextReveal } from "@/components/motion/text-reveal"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Writing on engineering, TypeScript, performance, and building for the web.",
  alternates: { canonical: "/blog" },
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    listPosts(),
    listBlogCategories(),
  ])

  return (
    <>
      <header className="relative overflow-hidden pt-40 pb-12 md:pb-16">
        <div aria-hidden className="absolute inset-0 bg-aurora" />
        <Container className="relative">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            <span aria-hidden className="h-px w-6 bg-brand" />
            Writing
          </p>
          <h1 className="mt-4 text-display-lg font-semibold tracking-tight">
            <TextReveal text="Notes from the" />{" "}
            <em className="font-display font-normal italic">
              <TextReveal text="field" delay={0.2} />
            </em>
          </h1>
          <p className="mt-4 max-w-[52ch] text-body-lg text-pretty text-muted-foreground">
            Long-form notes on engineering decisions, patterns, and the
            occasional lesson learned the hard way.
          </p>
        </Container>
      </header>
      <Container className="pb-24">
        <Reveal>
          {/* Suspense: the explorer reads useSearchParams for deep links. */}
          <Suspense fallback={<PostListSkeleton />}>
            <BlogExplorer posts={posts} categories={categories} />
          </Suspense>
        </Reveal>
      </Container>
    </>
  )
}
