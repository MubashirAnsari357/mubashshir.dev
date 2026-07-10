import Link from "next/link"

import { FallbackImage } from "@/components/ds/fallback-image"
import { Badge } from "@/components/ui/badge"
import type { PostSummary } from "@/lib/content/domain"

export function formatPostDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function PostRow({ post }: { post: PostSummary }) {
  return (
    <article className="group relative flex items-start gap-6 py-6">
      {post.coverImage && (
        <div className="relative hidden aspect-video w-40 shrink-0 overflow-hidden rounded-xl sm:block">
          <FallbackImage
            src={post.coverImage.url}
            alt={post.coverImage.alt}
            fill
            placeholder={post.coverImage.blurDataURL ? "blur" : undefined}
            blurDataURL={post.coverImage.blurDataURL}
            sizes="160px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="font-mono text-xs text-muted-foreground">
          <time dateTime={post.publishedAt}>
            {formatPostDate(post.publishedAt)}
          </time>
          {" · "}
          {post.readingTimeMinutes} min read
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight text-balance">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-pretty text-muted-foreground">
          {post.excerpt}
        </p>
        {post.categories.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.categories.map((category) => (
              <Badge
                key={category.id}
                variant="secondary"
                className="font-mono text-xs"
              >
                {category.name}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
