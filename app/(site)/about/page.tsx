import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Container } from "@/components/ds/container"
import { FallbackImage } from "@/components/ds/fallback-image"
import { BlurReveal } from "@/components/motion/blur-reveal"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { RichText } from "@/components/rich-text/rich-text"
import { Credentials } from "@/features/credentials/credentials"
import { getProfile } from "@/lib/content/services/profile-service"
import { initials } from "@/lib/utils"

export const metadata: Metadata = {
  title: "About",
  description: "The story, values, and background of Mubashshir Ansari.",
  alternates: { canonical: "/about" },
}

export default async function AboutPage() {
  const profile = await getProfile()
  if (!profile) notFound()

  return (
    <>
      <header className="relative overflow-hidden pt-40 pb-16 md:pb-20">
        <div aria-hidden className="absolute inset-0 bg-aurora" />
        <Container className="relative">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            <span aria-hidden className="h-px w-6 bg-brand" />
            About
          </p>
          <h1 className="mt-4 text-display-lg font-semibold tracking-tight">
            <TextReveal text="The story so" />{" "}
            <em className="font-display font-normal italic">
              <TextReveal text="far" delay={0.2} />
            </em>
          </h1>
        </Container>
      </header>

      <Container className="pb-8">
        <div className="grid items-start gap-12 lg:grid-cols-[280px_1fr]">
          <Reveal className="lg:sticky lg:top-28">
            {profile.avatar && (
              <div className="noise relative overflow-hidden rounded-3xl card-shine">
                <FallbackImage
                  src={profile.avatar.url}
                  alt={profile.avatar.alt}
                  width={profile.avatar.width}
                  height={profile.avatar.height}
                  fallbackText={initials(profile.name)}
                  fallbackClassName="text-5xl"
                  placeholder={profile.avatar.blurDataURL ? "blur" : undefined}
                  blurDataURL={profile.avatar.blurDataURL}
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="aspect-square w-full object-cover"
                />
              </div>
            )}
            <dl className="mt-6 space-y-4 font-mono text-xs text-muted-foreground">
              <div>
                <dt className="tracking-[0.16em] uppercase opacity-70">
                  Location
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  {profile.location}
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.16em] uppercase opacity-70">
                  Focus
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  {profile.headline}
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.16em] uppercase opacity-70">
                  Status
                </dt>
                <dd className="mt-1 text-sm text-foreground">
                  {profile.availability.label}
                </dd>
              </div>
            </dl>
          </Reveal>

          <BlurReveal>
            <RichText content={profile.about} className="max-w-[68ch]" />
          </BlurReveal>
        </div>
      </Container>

      <Credentials />
    </>
  )
}
