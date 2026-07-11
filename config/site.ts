/**
 * Compile-time fallbacks only. The CMS `siteSettings` singleton is the
 * runtime source of truth for everything listed here.
 */
export const siteConfig = {
  name: "Mubashshir Ansari",
  // No custom domain yet — env var carries the Vercel URL until one exists.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description: "Portfolio of Mubashshir Ansari, software engineer.",
  locale: "en_US",
} as const
