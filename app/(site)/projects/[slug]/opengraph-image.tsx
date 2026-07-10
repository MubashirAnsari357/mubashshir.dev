import { ImageResponse } from "next/og"

import { getProject } from "@/lib/content/services/project-service"
import { getSiteSettings } from "@/lib/content/services/profile-service"
import { siteConfig } from "@/config/site"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = "Project case study"

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [project, settings] = await Promise.all([
    getProject(slug),
    getSiteSettings(),
  ])
  const siteName = settings?.siteName ?? siteConfig.name

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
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
          fontSize: 26,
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
        Case study
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {project?.title ?? "Project"}
        </div>
        {project?.tagline && (
          <div style={{ fontSize: 34, color: "#a1a1aa", lineHeight: 1.35 }}>
            {project.tagline}
          </div>
        )}
      </div>
      <div style={{ fontSize: 30, color: "#a1a1aa" }}>{siteName}</div>
    </div>,
    size
  )
}
