import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Section } from "@/components/ds/section"
import { Reveal } from "@/components/motion/reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger"
import { listPosts } from "@/lib/content/services/post-service"
import { PostRow } from "./post-row"

export async function LatestPosts() {
  const posts = await listPosts({ limit: 3 })
  if (posts.length === 0) return null

  return (
    <Section
      id="writing"
      eyebrow="Writing"
      title={
        <>
          Notes from the{" "}
          <em className="font-display font-normal italic">field</em>
        </>
      }
    >
      <StaggerGroup className="divide-y divide-border">
        {posts.map((post) => (
          <StaggerItem key={post.id}>
            <PostRow post={post} />
          </StaggerItem>
        ))}
      </StaggerGroup>
      <Reveal className="mt-8">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          All posts
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </Section>
  )
}
