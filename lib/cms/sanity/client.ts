import { createClient } from "@sanity/client"

import { env } from "@/config/env"

/**
 * Read client for the published perspective. useCdn is OFF on purpose:
 * reads only happen at build time and right after webhook-driven
 * revalidation, where the API CDN can still be propagating the very write
 * that triggered the webhook — re-caching stale data for days. The live API
 * is always consistent, and this architecture makes runtime read volume
 * ~zero anyway.
 */
export const sanityClient = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION,
  useCdn: false,
  perspective: "published",
  token: env.SANITY_API_READ_TOKEN,
})
