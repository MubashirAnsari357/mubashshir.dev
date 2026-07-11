import { NextStudio } from "next-sanity/studio"

import config from "@/sanity.config"

export { metadata, viewport } from "next-sanity/studio"

// cacheComponents requires at least one sample param for dynamic routes.
export function generateStaticParams() {
  return [{ tool: [] }]
}

export default function StudioPage() {
  return <NextStudio config={config} />
}
