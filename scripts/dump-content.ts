/**
 * Adapter smoke test: fetches through the Sanity repository and prints
 * normalized domain data. Run after seeding:
 *
 *   pnpm exec tsx --env-file=.env.local scripts/dump-content.ts
 *
 * Everything printed must be domain-shaped — any `_type`/`_key`/`_ref`
 * in the output is a mapper bug.
 */
import { sanityRepository } from "../lib/cms/sanity/sanity-repository"

async function main() {
  const [profile, settings, navigation, projects, post, skillGroups, search] =
    await Promise.all([
      sanityRepository.getProfile(),
      sanityRepository.getSiteSettings(),
      sanityRepository.getNavigation(),
      sanityRepository.listProjects(),
      sanityRepository.getPostBySlug("taming-nextjs-cache-components"),
      sanityRepository.listSkillGroups(),
      sanityRepository.getSearchDocuments(),
    ])

  const out = {
    profile,
    settings,
    navigation,
    projectCount: projects.length,
    firstProject: projects[0],
    post: post && {
      ...post,
      body: `<RichText: ${post.body.blocks.length} blocks, ${post.wordCount} words>`,
    },
    skillGroups: skillGroups.map((group) => ({
      category: group.category.name,
      skills: group.skills.map((skill) => skill.name),
    })),
    searchCount: search.length,
  }

  const json = JSON.stringify(out, null, 2)
  console.log(json)

  const leaks = json.match(/"_(type|key|ref)"/g)
  if (leaks) {
    console.error(
      `\n❌ Sanity internals leaked into domain data: ${leaks.length} hits`
    )
    process.exit(1)
  }
  console.log("\n✅ No Sanity internals in domain output")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
