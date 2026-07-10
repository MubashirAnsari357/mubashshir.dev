import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"

import { GithubIcon } from "@/components/ds/brand-icons"
import { FallbackImage } from "@/components/ds/fallback-image"
import { initials } from "@/lib/utils"

import { Container } from "@/components/ds/container"
import { TechChip } from "@/components/ds/tech-chip"
import { BlurReveal } from "@/components/motion/blur-reveal"
import { Reveal } from "@/components/motion/reveal"
import { RichText } from "@/components/rich-text/rich-text"
import { ZoomableImage } from "@/components/rich-text/zoomable-image"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import type {
  BreadcrumbList as BreadcrumbListSchema,
  SoftwareSourceCode,
  WithContext,
} from "schema-dts"

import { JsonLd } from "@/components/seo/json-ld"
import { env } from "@/config/env"
import {
  getProject,
  listProjects,
  listProjectSlugs,
} from "@/lib/content/services/project-service"

export async function generateStaticParams() {
  const slugs = await listProjectSlugs()
  return slugs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  return {
    title: project.seo.title ?? project.title,
    description: project.seo.description ?? project.tagline,
    alternates: { canonical: project.seo.canonicalUrl ?? `/projects/${slug}` },
    robots: project.seo.noIndex ? { index: false } : undefined,
    openGraph: {
      title: project.seo.title ?? project.title,
      description: project.seo.description ?? project.tagline,
      type: "article",
    },
  }
}

const STATUS_LABEL = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
} as const

function formatYear(iso?: string) {
  return iso ? new Date(iso).getFullYear() : null
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const allProjects = await listProjects()
  const currentIndex = allProjects.findIndex((entry) => entry.slug === slug)
  const nextProject =
    currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : undefined

  const year =
    formatYear(project.completedAt) ?? formatYear(project.startedAt) ?? null
  const hasStory =
    project.problem.blocks.length > 0 || project.solution.blocks.length > 0

  const siteUrl = env.NEXT_PUBLIC_SITE_URL
  const projectJsonLd: WithContext<SoftwareSourceCode> = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.tagline,
    url: `${siteUrl}/projects/${project.slug}`,
    image: project.coverImage?.url,
    codeRepository: project.githubUrl,
    programmingLanguage: project.technologies
      .map((tech) => tech.name)
      .join(", "),
  }
  const breadcrumbJsonLd: WithContext<BreadcrumbListSchema> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Projects",
        item: `${siteUrl}/projects`,
      },
      { "@type": "ListItem", position: 2, name: project.title },
    ],
  }

  return (
    <article className="pt-32 pb-24">
      <JsonLd data={projectJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <Container>
        <Reveal>
          <Breadcrumb>
            <BreadcrumbList className="font-mono text-xs">
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/projects" />}>
                  Projects
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{project.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-gradient-fade text-display-lg font-semibold tracking-tight text-balance">
                {project.title}
              </h1>
              <p className="mt-4 text-body-lg text-pretty text-muted-foreground">
                {project.tagline}
              </p>
            </div>
            <div className="flex gap-3">
              {project.demoUrl && (
                <Button
                  render={
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  Live demo
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              )}
              {project.githubUrl && (
                <Button
                  variant="outline"
                  render={
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  <GithubIcon data-icon="inline-start" />
                  Source
                </Button>
              )}
            </div>
          </div>
        </Reveal>

        {project.coverImage && (
          <BlurReveal className="mt-12">
            <div className="noise overflow-hidden rounded-3xl card-shine">
              <FallbackImage
                src={project.coverImage.url}
                alt={project.coverImage.alt}
                width={project.coverImage.width}
                height={project.coverImage.height}
                fallbackText={initials(project.title)}
                placeholder={
                  project.coverImage.blurDataURL ? "blur" : undefined
                }
                blurDataURL={project.coverImage.blurDataURL}
                sizes="(max-width: 1200px) 100vw, 1152px"
                preload
                className="w-full"
              />
            </div>
          </BlurReveal>
        )}

        <Reveal className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-6 font-mono text-xs md:grid-cols-4">
          <div>
            <p className="tracking-[0.16em] text-muted-foreground uppercase opacity-70">
              Status
            </p>
            <p className="mt-1 text-sm">{STATUS_LABEL[project.status]}</p>
          </div>
          {year && (
            <div>
              <p className="tracking-[0.16em] text-muted-foreground uppercase opacity-70">
                Year
              </p>
              <p className="mt-1 text-sm">{year}</p>
            </div>
          )}
          {project.categories.length > 0 && (
            <div>
              <p className="tracking-[0.16em] text-muted-foreground uppercase opacity-70">
                Category
              </p>
              <p className="mt-1 text-sm">
                {project.categories.map((category) => category.name).join(", ")}
              </p>
            </div>
          )}
          {project.technologies.length > 0 && (
            <div>
              <p className="tracking-[0.16em] text-muted-foreground uppercase opacity-70">
                Stack
              </p>
              <p className="mt-1 text-sm">
                {project.technologies
                  .slice(0, 3)
                  .map((tech) => tech.name)
                  .join(", ")}
                {project.technologies.length > 3
                  ? ` +${project.technologies.length - 3}`
                  : ""}
              </p>
            </div>
          )}
        </Reveal>

        {hasStory && (
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {project.problem.blocks.length > 0 && (
              <Reveal>
                <div className="h-full rounded-2xl bg-secondary/40 p-6 md:p-8">
                  <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    The problem
                  </p>
                  <RichText
                    content={project.problem}
                    className="mt-4 text-[0.9375rem]"
                  />
                </div>
              </Reveal>
            )}
            {project.solution.blocks.length > 0 && (
              <Reveal delay={0.08}>
                <div className="h-full rounded-2xl bg-brand-muted p-6 md:p-8">
                  <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                    The solution
                  </p>
                  <RichText
                    content={project.solution}
                    className="mt-4 text-[0.9375rem]"
                  />
                </div>
              </Reveal>
            )}
          </div>
        )}

        {project.features.length > 0 && (
          <Reveal className="mt-16">
            <h2 className="text-display font-semibold tracking-tight">
              Key <em className="font-display font-normal italic">features</em>
            </h2>
            <ul className="mt-8 grid gap-x-8 gap-y-4 md:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-muted text-brand">
                    <Check className="size-3" />
                  </span>
                  <span className="text-[0.9375rem] text-muted-foreground">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        )}

        {project.architecture.blocks.length > 0 && (
          <Reveal className="mt-16">
            <h2 className="text-display font-semibold tracking-tight">
              Under the{" "}
              <em className="font-display font-normal italic">hood</em>
            </h2>
            <RichText
              content={project.architecture}
              className="mt-6 max-w-[68ch]"
            />
          </Reveal>
        )}

        {(project.challenges.blocks.length > 0 ||
          project.lessons.blocks.length > 0) && (
          <Reveal className="mt-16 max-w-[68ch]">
            <Accordion>
              {project.challenges.blocks.length > 0 && (
                <AccordionItem value="challenges">
                  <AccordionTrigger className="text-base font-semibold">
                    Challenges along the way
                  </AccordionTrigger>
                  <AccordionContent>
                    <RichText
                      content={project.challenges}
                      className="text-[0.9375rem]"
                    />
                  </AccordionContent>
                </AccordionItem>
              )}
              {project.lessons.blocks.length > 0 && (
                <AccordionItem value="lessons">
                  <AccordionTrigger className="text-base font-semibold">
                    Lessons learned
                  </AccordionTrigger>
                  <AccordionContent>
                    <RichText
                      content={project.lessons}
                      className="text-[0.9375rem]"
                    />
                  </AccordionContent>
                </AccordionItem>
              )}
            </Accordion>
          </Reveal>
        )}

        {project.gallery.length > 0 && (
          <Reveal className="mt-16">
            <h2 className="text-display font-semibold tracking-tight">
              In <em className="font-display font-normal italic">pictures</em>
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {project.gallery.map((item, index) =>
                item.kind === "image" ? (
                  <ZoomableImage
                    key={index}
                    image={item.image}
                    caption={item.image.caption}
                    className="my-0"
                    sizes="(max-width: 768px) 100vw, 576px"
                  />
                ) : (
                  <div key={index} className="overflow-hidden rounded-xl">
                    <video
                      src={item.url}
                      controls
                      preload="none"
                      title={item.title}
                      className="w-full"
                    />
                  </div>
                )
              )}
            </div>
          </Reveal>
        )}

        {project.technologies.length > 0 && (
          <Reveal className="mt-16">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Built with
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <TechChip key={tech.id} label={tech.name} />
              ))}
            </div>
          </Reveal>
        )}

        {nextProject && nextProject.slug !== slug && (
          <Reveal className="mt-20">
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center justify-between rounded-2xl p-6 card-shine md:p-8"
            >
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Next project
                </p>
                <p className="mt-2 text-title font-semibold tracking-tight">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="size-5 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-foreground" />
            </Link>
          </Reveal>
        )}
      </Container>
    </article>
  )
}
