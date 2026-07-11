import { getResume } from "@/lib/content/services/profile-service"

/**
 * Stable /resume URL → 307 to the current CMS PDF. Swapping the PDF in the
 * Studio updates this immediately (webhook revalidates the cached service).
 */
export async function GET() {
  const resume = await getResume()
  if (!resume) {
    return new Response("Résumé not available", { status: 404 })
  }
  const url = new URL(resume.file.url)
  // Sanity CDN: `dl` forces a download with a friendly filename.
  url.searchParams.set("dl", resume.file.filename)
  return Response.redirect(url, 307)
}
