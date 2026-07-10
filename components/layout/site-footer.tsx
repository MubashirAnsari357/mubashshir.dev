import type { Route } from "next"
import { cacheLife } from "next/cache"
import Link from "next/link"

import { AvailabilityBadge } from "@/components/ds/availability-badge"
import { Container } from "@/components/ds/container"
import { SocialLinks } from "@/components/ds/social-links"
import { Kbd } from "@/components/ui/kbd"
import type { Navigation, Profile } from "@/lib/content/domain"

interface SiteFooterProps {
  navigation: Navigation | null
  profile: Profile | null
  siteName: string
  /** Slot for the visitor counter (streams in its own Suspense hole). */
  counter?: React.ReactNode
}

/** new Date() is a dynamic signal under cacheComponents — cache it daily. */
async function getCopyrightYear() {
  "use cache"
  cacheLife("days")
  return new Date().getFullYear()
}

export async function SiteFooter({
  navigation,
  profile,
  siteName,
  counter,
}: SiteFooterProps) {
  const year = await getCopyrightYear()
  const watermark = siteName.split(" ")[0] ?? siteName

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border">
      <Container className="relative z-10 py-16">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-4">
            <p className="text-lg font-semibold tracking-tight">
              {siteName}
              <span className="text-brand">.</span>
            </p>
            {profile?.shortBio && (
              <p className="max-w-sm text-sm text-pretty text-muted-foreground">
                {profile.shortBio}
              </p>
            )}
            {profile?.availability && (
              <AvailabilityBadge
                status={profile.availability.status}
                label={profile.availability.label}
              />
            )}
          </div>

          <nav aria-label="Footer">
            <p className="mb-4 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Explore
            </p>
            <ul className="space-y-2.5">
              {(navigation?.footer ?? []).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href as Route}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              Connect
            </p>
            {profile?.socialLinks && (
              <SocialLinks links={profile.socialLinks} />
            )}
            {profile?.location && (
              <p className="mt-4 font-mono text-xs text-muted-foreground">
                {profile.location}
              </p>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {siteName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {counter}
            <p className="hidden items-center gap-1.5 md:flex">
              <Kbd>⌘K</Kbd> to navigate
            </p>
          </div>
        </div>
      </Container>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-[-0.22em] left-1/2 -translate-x-1/2 text-[26vw] leading-none font-bold tracking-tighter whitespace-nowrap text-foreground/3 select-none"
      >
        {watermark}
      </span>
    </footer>
  )
}
