import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  typedRoutes: true,
  images: {
    // Object form, `search` omitted: Sanity image URLs carry query params
    // (?auto=format). The `new URL(...)` shorthand sets search to "" which
    // means "no query string allowed" and rejects every Sanity image.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
}

export default nextConfig
