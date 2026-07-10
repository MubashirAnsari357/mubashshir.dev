import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  cacheComponents: true,
  typedRoutes: true,
  images: {
    remotePatterns: [new URL("https://cdn.sanity.io/images/**")],
  },
}

export default nextConfig
