import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { env } from "@/config/env"
import { siteConfig } from "@/config/site"
import { getSiteSettings } from "@/lib/content/services/profile-service"
import { cn } from "@/lib/utils"

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const siteName = settings?.siteName ?? siteConfig.name
  return {
    // Deployment URL is the metadata base; the CMS drives copy.
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: {
      default: siteName,
      template: settings?.titleTemplate ?? `%s — ${siteName}`,
    },
    description: settings?.description ?? siteConfig.description,
    keywords: settings?.keywords,
    openGraph: {
      type: "website",
      siteName,
      locale: settings?.locale ?? siteConfig.locale,
      url: "/",
    },
    twitter: { card: "summary_large_image" },
    alternates: {
      canonical: "/",
      types: { "application/rss+xml": "/feed.xml" },
    },
    robots: { index: true, follow: true },
  }
}

const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const fontDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        fontSans.variable,
        fontMono.variable,
        fontDisplay.variable
      )}
    >
      <body>
        {/* MotionProvider lives in the (site) layout, NOT here: Sanity
            Studio renders motion.* components internally, which throw
            inside a strict LazyMotion boundary. */}
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
