import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"
import { getSiteSettings } from "@/lib/content/services/profile-service"

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const settings = await getSiteSettings()
  return {
    name: settings?.siteName ?? siteConfig.name,
    short_name: (settings?.siteName ?? siteConfig.name).split(" ")[0],
    description: settings?.description ?? siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#131316",
    theme_color: "#131316",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  }
}
