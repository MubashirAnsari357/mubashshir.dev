import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { FallbackImage } from "@/components/ds/fallback-image"
import { Section } from "@/components/ds/section"
import { Reveal } from "@/components/motion/reveal"
import { getProfile } from "@/lib/content/services/profile-service"
import { initials } from "@/lib/utils"

export async function AboutPreview() {
  const profile = await getProfile()
  if (!profile) return null

  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          The person behind the{" "}
          <em className="font-display font-normal italic">pixels</em>
        </>
      }
    >
      <div className="grid items-start gap-10 md:grid-cols-[auto_1fr]">
        {profile.avatar && (
          <Reveal>
            <div className="noise relative w-44 overflow-hidden rounded-3xl card-shine md:w-56">
              <FallbackImage
                src={profile.avatar.url}
                alt={profile.avatar.alt}
                width={profile.avatar.width}
                height={profile.avatar.height}
                fallbackText={initials(profile.name)}
                fallbackClassName="text-4xl"
                placeholder={profile.avatar.blurDataURL ? "blur" : undefined}
                blurDataURL={profile.avatar.blurDataURL}
                sizes="(max-width: 768px) 176px, 224px"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>
        )}
        <Reveal delay={0.1}>
          <p className="max-w-[58ch] text-body-lg text-pretty text-muted-foreground">
            {profile.shortBio}
          </p>
          <dl className="mt-6 grid max-w-md grid-cols-2 gap-4 font-mono text-xs text-muted-foreground">
            <div>
              <dt className="tracking-[0.16em] uppercase opacity-70">
                Location
              </dt>
              <dd className="mt-1 text-sm text-foreground">
                {profile.location}
              </dd>
            </div>
            <div>
              <dt className="tracking-[0.16em] uppercase opacity-70">Status</dt>
              <dd className="mt-1 text-sm text-foreground">
                {profile.availability.label}
              </dd>
            </div>
          </dl>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            More about me
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </Section>
  )
}
