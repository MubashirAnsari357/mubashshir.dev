import { Suspense } from "react"
import type { Person, WebSite, WithContext } from "schema-dts"

import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { MotionProvider } from "@/components/motion/motion-provider"
import { JsonLd } from "@/components/seo/json-ld"
import { Toaster } from "@/components/ui/sonner"
import { LazyCommandPalette } from "@/features/search/lazy-command-palette"
import { VisitorCounter } from "@/features/visitor-counter/visitor-counter"
import { env } from "@/config/env"
import { siteConfig } from "@/config/site"
import {
  getNavigation,
  getProfile,
  getSiteSettings,
} from "@/lib/content/services/profile-service"
import { getSearchDocuments } from "@/lib/content/services/search-service"

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [navigation, profile, settings, searchDocuments] = await Promise.all([
    getNavigation(),
    getProfile(),
    getSiteSettings(),
    getSearchDocuments(),
  ])
  const siteName = settings?.siteName ?? siteConfig.name
  const siteUrl = env.NEXT_PUBLIC_SITE_URL

  const personJsonLd: WithContext<Person> | null = profile
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: profile.headline,
        email: profile.email,
        url: siteUrl,
        image: profile.avatar?.url,
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location,
        },
        sameAs: profile.socialLinks
          .filter((link) => !link.url.startsWith("mailto:"))
          .map((link) => link.url),
      }
    : null

  const websiteJsonLd: WithContext<WebSite> = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: settings?.description ?? siteConfig.description,
  }

  return (
    <MotionProvider>
      {personJsonLd && <JsonLd data={personJsonLd} />}
      <JsonLd data={websiteJsonLd} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:border-border focus:bg-background focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <SiteHeader items={navigation?.main ?? []} siteName={siteName} />
      <LazyCommandPalette
        documents={searchDocuments}
        navItems={navigation?.main ?? []}
        email={profile?.email ?? ""}
      />
      <main id="main">{children}</main>
      <SiteFooter
        navigation={navigation}
        profile={profile}
        siteName={siteName}
        counter={
          <Suspense fallback={null}>
            <VisitorCounter />
          </Suspense>
        }
      />
      <Toaster />
    </MotionProvider>
  )
}
