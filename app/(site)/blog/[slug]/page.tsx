import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Container } from "@/components/ds/container"
import { FallbackImage } from "@/components/ds/fallback-image"
import { BlurReveal } from "@/components/motion/blur-reveal"
import { Reveal } from "@/components/motion/reveal"
import { ScrollProgress } from "@/components/motion/scroll-progress"
import { RichText } from "@/components/rich-text/rich-text"
import { Toc } from "@/components/rich-text/toc"
import type {
  BlogPosting,
  BreadcrumbList as BreadcrumbListSchema,
  WithContext,
} from "schema-dts"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { JsonLd } from "@/components/seo/json-ld"
import { env } from "@/config/env"
import { formatPostDate } from "@/features/blog/post-row"
import { getPost, listPostSlugs } from "@/lib/content/services/post-service"
import { getProfile } from "@/lib/content/services/profile-service"

export async function generateStaticParams() {
  const slugs = await listPostSlugs()
  return slugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}
  return {
    title: post.seo.title ?? post.title,
    description: post.seo.description ?? post.excerpt,
    alternates: { canonical: post.seo.canonicalUrl ?? `/blog/${slug}` },
    robots: post.seo.noIndex ? { index: false } : undefined,
    openGraph: {
      title: post.seo.title ?? post.title,
      description: post.seo.description ?? post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
  }
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params
  const [post, profile] = await Promise.all([getPost(slug), getProfile()])
  if (!post) notFound()

  const siteUrl = env.NEXT_PUBLIC_SITE_URL
  const articleJsonLd: WithContext<BlogPosting> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage?.url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    wordCount: post.wordCount,
    keywords: post.tags.join(", "),
    url: `${siteUrl}/blog/${post.slug}`,
    author: profile
      ? { "@type": "Person", name: profile.name, url: siteUrl }
      : undefined,
  }
  const breadcrumbJsonLd: WithContext<BreadcrumbListSchema> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      { "@type": "ListItem", position: 2, name: post.title },
    ],
  }

  return (
    <article className="pt-32 pb-24">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <ScrollProgress />
      <Container>
        <Reveal>
          <Breadcrumb>
            <BreadcrumbList className="font-mono text-xs">
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/blog" />}>
                  Blog
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="line-clamp-1">
                  {post.title}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <header className="mt-8 max-w-3xl">
            <p className="font-mono text-xs text-muted-foreground">
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
              {" · "}
              {post.readingTimeMinutes} min read
              {post.categories.length > 0 && (
                <>
                  {" · "}
                  {post.categories.map((category) => category.name).join(", ")}
                </>
              )}
            </p>
            <h1 className="mt-4 text-gradient-fade text-display-lg font-semibold tracking-tight text-balance">
              {post.title}
            </h1>
            <p className="mt-4 text-body-lg text-pretty text-muted-foreground">
              {post.excerpt}
            </p>
          </header>
        </Reveal>

        {post.coverImage && (
          <BlurReveal className="mt-10">
            <div className="overflow-hidden rounded-3xl card-shine">
              <FallbackImage
                src={post.coverImage.url}
                alt={post.coverImage.alt}
                width={post.coverImage.width}
                height={post.coverImage.height}
                placeholder={post.coverImage.blurDataURL ? "blur" : undefined}
                blurDataURL={post.coverImage.blurDataURL}
                sizes="(max-width: 1200px) 100vw, 1152px"
                preload
                className="w-full"
              />
            </div>
          </BlurReveal>
        )}

        <div className="mt-12 grid gap-12 xl:grid-cols-[1fr_220px]">
          <RichText content={post.body} className="max-w-[68ch] min-w-0" />
          <aside className="hidden xl:block">
            <Toc headings={post.headings} className="sticky top-28" />
          </aside>
        </div>

        {post.tags.length > 0 && (
          <div className="mt-16 border-t border-border pt-8">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="font-mono text-xs"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Container>
    </article>
  )
}
