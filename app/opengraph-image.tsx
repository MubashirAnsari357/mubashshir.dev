import { ImageResponse } from "next/og"

import { siteConfig } from "@/config/site"
import {
  getProfile,
  getSiteSettings,
} from "@/lib/content/services/profile-service"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Portfolio"

export default async function OpengraphImage() {
  const [settings, profile] = await Promise.all([
    getSiteSettings(),
    getProfile(),
  ])
  const name = profile?.name ?? settings?.siteName ?? siteConfig.name
  const headline = profile?.headline ?? ""

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 80,
        backgroundColor: "#101014",
        backgroundImage:
          "radial-gradient(800px 500px at 50% -10%, rgba(109,94,217,0.35), transparent 60%)",
        color: "#fafafa",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 28,
          color: "#a1a1aa",
        }}
      >
        <div
          style={{
            width: 48,
            height: 4,
            backgroundColor: "#8b7ce8",
            borderRadius: 2,
          }}
        />
        Portfolio
      </div>
      <div
        style={{
          marginTop: 24,
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1.05,
        }}
      >
        {name}
      </div>
      {headline && (
        <div style={{ marginTop: 20, fontSize: 40, color: "#a1a1aa" }}>
          {headline}
        </div>
      )}
    </div>,
    size
  )
}
