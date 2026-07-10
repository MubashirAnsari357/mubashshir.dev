import {
  block,
  bullets,
  codeBlock,
  img,
  ref,
  singleRef,
  type ImageSpec,
} from "./helpers"

/** Every image the seed uploads (picsum placeholders, deterministic seeds). */
export const IMAGE_SPECS: ImageSpec[] = [
  { key: "avatar", width: 900, height: 900 },
  { key: "og-default", width: 1200, height: 630 },
  { key: "exp-cloudmates", width: 400, height: 400 },
  { key: "exp-pixelforge", width: 400, height: 400 },
  { key: "exp-nimbus", width: 400, height: 400 },
  { key: "exp-freelance", width: 400, height: 400 },
  { key: "proj-devflow", width: 1600, height: 1000 },
  { key: "proj-devflow-g1", width: 1600, height: 1000 },
  { key: "proj-devflow-g2", width: 1600, height: 1000 },
  { key: "proj-atlas", width: 1600, height: 1000 },
  { key: "proj-atlas-g1", width: 1600, height: 1000 },
  { key: "proj-pulse", width: 1600, height: 1000 },
  { key: "proj-fieldnote", width: 1600, height: 1000 },
  { key: "proj-lens", width: 1600, height: 1000 },
  { key: "proj-relay", width: 1600, height: 1000 },
  { key: "post-cache", width: 1600, height: 900 },
  { key: "post-cms", width: 1600, height: 900 },
  { key: "post-motion", width: 1600, height: 900 },
  { key: "post-ts", width: 1600, height: 900 },
  { key: "post-career", width: 1600, height: 900 },
  { key: "avatar-t1", width: 400, height: 400 },
  { key: "avatar-t2", width: 400, height: 400 },
  { key: "avatar-t3", width: 400, height: 400 },
  { key: "avatar-t4", width: 400, height: 400 },
  { key: "edu-1", width: 400, height: 400 },
  { key: "edu-2", width: 400, height: 400 },
]

const TECHNOLOGIES = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Docker",
  "AWS",
  "Redis",
  "GraphQL",
  "Python",
  "Go",
  "Sanity",
].map((name) => {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+$/, "")
  return {
    _id: `technology-${slug}`,
    _type: "technology",
    name,
    slug: { _type: "slug", current: slug },
  }
})

const tech = (name: string) =>
  ref(TECHNOLOGIES.find((t) => t.name === name)!._id)

const CATEGORIES = [
  { name: "Frontend", kind: "skill", order: 0 },
  { name: "Backend", kind: "skill", order: 1 },
  { name: "Database", kind: "skill", order: 2 },
  { name: "DevOps & Cloud", kind: "skill", order: 3 },
  { name: "Tools", kind: "skill", order: 4 },
  { name: "Web App", kind: "project", order: 0 },
  { name: "Open Source", kind: "project", order: 1 },
  { name: "SaaS", kind: "project", order: 2 },
  { name: "Engineering", kind: "blog", order: 0 },
  { name: "Tutorials", kind: "blog", order: 1 },
  { name: "Career", kind: "blog", order: 2 },
].map(({ name, kind, order }) => {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+$/, "")
  return {
    _id: `category-${kind}-${slug}`,
    _type: "category",
    name,
    slug: { _type: "slug", current: slug },
    kind,
    orderRank: order,
  }
})

const cat = (kind: string, name: string) =>
  ref(CATEGORIES.find((c) => c.kind === kind && c.name === name)!._id)

const catRef = (kind: string, name: string) =>
  singleRef(CATEGORIES.find((c) => c.kind === kind && c.name === name)!._id)

const SKILLS: Array<{ name: string; category: string; level: number }> = [
  { name: "React", category: "Frontend", level: 5 },
  { name: "Next.js", category: "Frontend", level: 5 },
  { name: "TypeScript", category: "Frontend", level: 5 },
  { name: "Tailwind CSS", category: "Frontend", level: 5 },
  { name: "Motion", category: "Frontend", level: 4 },
  { name: "Node.js", category: "Backend", level: 5 },
  { name: "GraphQL", category: "Backend", level: 4 },
  { name: "REST APIs", category: "Backend", level: 5 },
  { name: "Go", category: "Backend", level: 3 },
  { name: "Python", category: "Backend", level: 4 },
  { name: "PostgreSQL", category: "Database", level: 5 },
  { name: "Redis", category: "Database", level: 4 },
  { name: "Prisma", category: "Database", level: 4 },
  { name: "MongoDB", category: "Database", level: 3 },
  { name: "Docker", category: "DevOps & Cloud", level: 4 },
  { name: "AWS", category: "DevOps & Cloud", level: 4 },
  { name: "Kubernetes", category: "DevOps & Cloud", level: 3 },
  { name: "CI/CD", category: "DevOps & Cloud", level: 4 },
  { name: "Git", category: "Tools", level: 5 },
  { name: "Figma", category: "Tools", level: 3 },
]

export function buildDocuments(
  a: Record<string, string>,
  resumeAssetId: string
) {
  const docs: Record<string, unknown>[] = []

  // ── Singletons ────────────────────────────────────────────────────
  docs.push({
    _id: "profile",
    _type: "profile",
    name: "Mubashshir Ansari",
    headline: "Full-stack engineer",
    shortBio:
      "I design and build fast, accessible web products end to end — from database schema to the last easing curve. Currently focused on Next.js, TypeScript, and developer experience.",
    about: [
      block(
        "I'm a full-stack engineer who cares as much about the craft of an interface as the architecture behind it. Over the last six years I've shipped products for startups and agencies — dashboards, developer tools, e-commerce, and content platforms."
      ),
      block(
        "My sweet spot is the intersection of product and engineering: taking a fuzzy idea, shaping it into something concrete, and sweating the details until it feels inevitable. I believe the best software disappears — it's fast, obvious, and quietly delightful."
      ),
      block("What I value", "h2"),
      ...bullets([
        "Simplicity over cleverness — code is read far more than it is written",
        "Performance and accessibility are features, not afterthoughts",
        "Strong opinions, loosely held — data settles debates",
        "Ship, measure, iterate",
      ]),
      block(
        "Away from the keyboard I read too much sci-fi, chase street food, and occasionally convince myself I'll finish a side project on the weekend."
      ),
    ],
    avatar: img(a["avatar"], "Portrait of Mubashshir Ansari"),
    location: "Mumbai, India",
    email: "hello@example.com",
    availability: {
      _type: "availability",
      status: "available",
      label: "Available for work",
      showInHero: true,
    },
  })

  docs.push({
    _id: "siteSettings",
    _type: "siteSettings",
    siteName: "Mubashshir Ansari",
    siteUrl: "http://localhost:3000",
    titleTemplate: "%s — Mubashshir Ansari",
    description:
      "Portfolio of Mubashshir Ansari — full-stack engineer building fast, accessible web products with Next.js and TypeScript.",
    keywords: [
      "full-stack engineer",
      "next.js",
      "typescript",
      "react",
      "portfolio",
    ],
    defaultOgImage: img(
      a["og-default"],
      "Mubashshir Ansari — full-stack engineer"
    ),
    locale: "en_US",
  })

  docs.push({
    _id: "navigation",
    _type: "navigation",
    main: [
      {
        _type: "navItem",
        _key: "n1",
        label: "Home",
        href: "/",
        external: false,
      },
      {
        _type: "navItem",
        _key: "n2",
        label: "Projects",
        href: "/projects",
        external: false,
      },
      {
        _type: "navItem",
        _key: "n3",
        label: "Blog",
        href: "/blog",
        external: false,
      },
      {
        _type: "navItem",
        _key: "n4",
        label: "About",
        href: "/about",
        external: false,
      },
      {
        _type: "navItem",
        _key: "n5",
        label: "Contact",
        href: "/contact",
        external: false,
      },
    ],
    footer: [
      {
        _type: "navItem",
        _key: "f1",
        label: "Projects",
        href: "/projects",
        external: false,
      },
      {
        _type: "navItem",
        _key: "f2",
        label: "Blog",
        href: "/blog",
        external: false,
      },
      {
        _type: "navItem",
        _key: "f3",
        label: "About",
        href: "/about",
        external: false,
      },
      {
        _type: "navItem",
        _key: "f4",
        label: "Contact",
        href: "/contact",
        external: false,
      },
      {
        _type: "navItem",
        _key: "f5",
        label: "Résumé",
        href: "/resume",
        external: false,
      },
      {
        _type: "navItem",
        _key: "f6",
        label: "RSS",
        href: "/feed.xml",
        external: false,
      },
    ],
  })

  docs.push({
    _id: "socialLinks",
    _type: "socialLinks",
    links: [
      {
        _type: "socialLink",
        _key: "s1",
        platform: "github",
        label: "GitHub",
        url: "https://github.com/mubashshir",
        handle: "@mubashshir",
      },
      {
        _type: "socialLink",
        _key: "s2",
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/mubashshir-ansari",
      },
      {
        _type: "socialLink",
        _key: "s3",
        platform: "x",
        label: "X (Twitter)",
        url: "https://x.com/mubashshir",
        handle: "@mubashshir",
      },
      {
        _type: "socialLink",
        _key: "s4",
        platform: "email",
        label: "Email",
        url: "mailto:hello@example.com",
      },
    ],
  })

  docs.push({
    _id: "resume",
    _type: "resume",
    label: "Download résumé",
    file: {
      _type: "file",
      asset: { _type: "reference", _ref: resumeAssetId },
    },
  })

  // ── Taxonomies ────────────────────────────────────────────────────
  docs.push(...TECHNOLOGIES, ...CATEGORIES)

  docs.push(
    ...SKILLS.map((s, i) => ({
      _id: `skill-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      _type: "skill",
      name: s.name,
      level: s.level,
      category: catRef("skill", s.category),
      featured: s.level >= 5,
      orderRank: i,
    }))
  )

  // ── Experience ────────────────────────────────────────────────────
  docs.push(
    {
      _id: "experience-cloudmates",
      _type: "experience",
      company: "Cloudmates",
      companyUrl: "https://cloudmates.co",
      logo: img(a["exp-cloudmates"], "Cloudmates logo"),
      role: "Senior Full-stack Engineer",
      employmentType: "full-time",
      workMode: "hybrid",
      location: "Mumbai, India",
      startDate: "2023-06-01",
      isCurrent: true,
      endDate: null,
      summary:
        "Leading frontend architecture for client platforms serving 200k+ monthly users. Own the design system, performance budgets, and the migration from a legacy SPA to Next.js App Router.",
      highlights: [
        "Cut p75 LCP from 4.1s to 1.3s across the flagship product",
        "Designed a CMS-agnostic content layer reused by three client projects",
        "Mentor a team of four engineers; run the frontend guild",
      ],
      technologies: [
        tech("Next.js"),
        tech("TypeScript"),
        tech("PostgreSQL"),
        tech("AWS"),
      ],
    },
    {
      _id: "experience-pixelforge",
      _type: "experience",
      company: "Pixelforge Studio",
      companyUrl: "https://example.com",
      logo: img(a["exp-pixelforge"], "Pixelforge Studio logo"),
      role: "Full-stack Engineer",
      employmentType: "full-time",
      workMode: "remote",
      location: "Remote",
      startDate: "2021-03-01",
      endDate: "2023-05-31",
      isCurrent: false,
      summary:
        "Built e-commerce and marketing sites for design-led brands. Shipped ten productions launches, from headless storefronts to interactive campaign microsites.",
      highlights: [
        "Shipped a headless Shopify storefront doing $2M+ ARR",
        "Introduced automated visual regression testing, cutting QA time 40%",
      ],
      technologies: [
        tech("React"),
        tech("Node.js"),
        tech("GraphQL"),
        tech("Tailwind CSS"),
      ],
    },
    {
      _id: "experience-nimbus",
      _type: "experience",
      company: "Nimbus Labs",
      logo: img(a["exp-nimbus"], "Nimbus Labs logo"),
      role: "Frontend Engineer",
      employmentType: "full-time",
      workMode: "onsite",
      location: "Pune, India",
      startDate: "2019-07-01",
      endDate: "2021-02-28",
      isCurrent: false,
      summary:
        "First frontend hire at a B2B analytics startup. Built the dashboard product from scratch — charts, real-time updates, and a component library that outlived my tenure.",
      highlights: [
        "Built the core dashboard used by 60+ enterprise customers",
        "Reduced bundle size 55% with route-level code splitting",
      ],
      technologies: [tech("React"), tech("TypeScript"), tech("Redis")],
    },
    {
      _id: "experience-freelance",
      _type: "experience",
      company: "Independent",
      logo: img(a["exp-freelance"], "Freelance logo"),
      role: "Freelance Web Developer",
      employmentType: "freelance",
      workMode: "remote",
      location: "Remote",
      startDate: "2018-01-01",
      endDate: "2019-06-30",
      isCurrent: false,
      summary:
        "Designed and built websites for small businesses and early-stage founders — twelve projects across restaurants, clinics, and local commerce.",
      highlights: [
        "Maintained a 100% on-time delivery record across 12 client projects",
      ],
      technologies: [tech("React"), tech("Node.js")],
    }
  )

  // ── Projects ──────────────────────────────────────────────────────
  docs.push(
    {
      _id: "project-devflow",
      _type: "project",
      title: "Devflow",
      slug: { _type: "slug", current: "devflow" },
      tagline:
        "A developer-first project tracker with keyboard-driven UX and sub-second sync.",
      coverImage: img(a["proj-devflow"], "Devflow dashboard"),
      gallery: [
        img(a["proj-devflow-g1"], "Devflow board view"),
        img(a["proj-devflow-g2"], "Devflow command palette"),
      ],
      problem: [
        block(
          "Small engineering teams juggle work across issue trackers built for enterprise process, not flow. Every action takes three clicks, pages load slowly, and context lives in five tabs."
        ),
      ],
      solution: [
        block(
          "Devflow strips project tracking to its essentials and makes every action reachable from a command palette. Optimistic updates and a local-first cache make the UI feel instant; background sync keeps the server honest."
        ),
        codeBlock(
          "typescript",
          `// Optimistic mutation with rollback
const updateIssue = useMutation({
  mutationFn: patchIssue,
  onMutate: async (next) => {
    await queryClient.cancelQueries({ queryKey: ["issue", next.id] })
    const prev = queryClient.getQueryData(["issue", next.id])
    queryClient.setQueryData(["issue", next.id], next)
    return { prev }
  },
  onError: (_e, next, ctx) =>
    queryClient.setQueryData(["issue", next.id], ctx?.prev),
})`,
          "use-update-issue.ts"
        ),
      ],
      features: [
        "Command palette for every action — the mouse is optional",
        "Optimistic, local-first updates with conflict-safe rollback",
        "Realtime presence and typing indicators",
        "Keyboard-first triage mode for clearing a backlog fast",
      ],
      architecture: [
        block(
          "Next.js App Router frontend with a Node.js API over PostgreSQL. Redis powers presence and pub/sub fan-out; a thin WebSocket gateway pushes invalidations to connected clients."
        ),
      ],
      challenges: [
        block(
          "Conflict resolution was the hard part: two users editing the same issue offline needed deterministic merges. Field-level last-write-wins with vector timestamps covered 95% of cases; the rest surface as explicit conflicts in the UI."
        ),
      ],
      lessons: [
        block(
          "Optimism is a UX feature with an engineering tax — every optimistic write needs a rollback story. Budget for it up front, not after the first data-loss bug."
        ),
      ],
      technologies: [
        tech("Next.js"),
        tech("TypeScript"),
        tech("PostgreSQL"),
        tech("Redis"),
        tech("Node.js"),
      ],
      categories: [cat("project", "SaaS"), cat("project", "Web App")],
      tags: ["realtime", "local-first", "developer-tools"],
      githubUrl: "https://github.com/mubashshir/devflow",
      demoUrl: "https://devflow-demo.vercel.app",
      featured: true,
      status: "live",
      startedAt: "2024-08-01",
      completedAt: "2025-03-15",
      orderRank: 0,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: Devflow, a keyboard-driven project tracker with local-first sync built on Next.js, PostgreSQL, and Redis.",
      },
    },
    {
      _id: "project-atlas",
      _type: "project",
      title: "Atlas UI",
      slug: { _type: "slug", current: "atlas-ui" },
      tagline:
        "An open-source React component library with accessibility baked in, not bolted on.",
      coverImage: img(a["proj-atlas"], "Atlas UI component gallery"),
      gallery: [img(a["proj-atlas-g1"], "Atlas UI documentation site")],
      problem: [
        block(
          "Teams rebuild the same twenty components in every project — and get keyboard navigation, focus management, and ARIA subtly wrong every time."
        ),
      ],
      solution: [
        block(
          "Atlas ships headless behavior hooks plus a styled layer, so teams keep their design language but inherit correct interactions. Every component ships with axe-verified tests and a keyboard-support table in the docs."
        ),
      ],
      features: [
        "28 components, WAI-ARIA APG-compliant",
        "Headless hooks + optional styled layer",
        "Zero-runtime theming via CSS custom properties",
        "Fully tree-shakeable; median component costs 2.1 kB",
      ],
      architecture: [
        block(
          "A pnpm monorepo: core behavior hooks, a styled package, and a docs site. CI runs unit, axe, and visual-regression suites on every PR; releases are automated with changesets."
        ),
      ],
      challenges: [
        block(
          "Focus management in nested overlay stacks (dialog → dropdown → tooltip) took three redesigns. The fix was a global focus-scope registry instead of per-component traps."
        ),
      ],
      lessons: [
        block(
          "In open source, docs are the product. The adoption curve bent upward the week interactive examples replaced prop tables."
        ),
      ],
      technologies: [tech("React"), tech("TypeScript")],
      categories: [cat("project", "Open Source")],
      tags: ["accessibility", "design-systems", "open-source"],
      githubUrl: "https://github.com/mubashshir/atlas-ui",
      demoUrl: "https://atlas-ui-docs.vercel.app",
      featured: true,
      status: "live",
      startedAt: "2023-11-01",
      orderRank: 1,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: Atlas UI, an accessible open-source React component library with headless hooks and a styled layer.",
      },
    },
    {
      _id: "project-pulse",
      _type: "project",
      title: "Pulse",
      slug: { _type: "slug", current: "pulse" },
      tagline: "Privacy-friendly web analytics that fits in a 1 kB script.",
      coverImage: img(a["proj-pulse"], "Pulse analytics dashboard"),
      gallery: [],
      problem: [
        block(
          "Site owners want traffic insight without shipping 200 kB of tracking script or a cookie banner. Existing lightweight options bury the useful numbers."
        ),
      ],
      solution: [
        block(
          "Pulse collects pageviews, referrers, and vitals with a 1 kB beacon, no cookies, and daily-rotating anonymous hashes. The dashboard answers the three questions that matter — what's popular, where it came from, is it fast — in one screen."
        ),
      ],
      features: [
        "1 kB tracking beacon, no cookies, GDPR-friendly by design",
        "Core Web Vitals collection with per-route breakdowns",
        "Edge ingestion — sub-50ms beacon responses worldwide",
      ],
      architecture: [
        block(
          "Beacons hit an edge worker that validates, hashes, and batches events into PostgreSQL. Go workers roll minute-level events into hourly and daily aggregates that power the dashboard."
        ),
      ],
      challenges: [
        block(
          "Counting unique visitors without cookies meant daily-rotating salted hashes — accurate enough for trends while keeping raw identifiers unrecoverable."
        ),
      ],
      lessons: [
        block(
          "Aggregate early. Storing raw events forever is a cost problem and a privacy liability."
        ),
      ],
      technologies: [
        tech("Go"),
        tech("PostgreSQL"),
        tech("React"),
        tech("Redis"),
      ],
      categories: [cat("project", "SaaS")],
      tags: ["analytics", "privacy", "edge"],
      githubUrl: "https://github.com/mubashshir/pulse",
      featured: false,
      status: "live",
      startedAt: "2024-02-01",
      completedAt: "2024-07-30",
      orderRank: 2,
      seo: { _type: "seo" },
    },
    {
      _id: "project-fieldnote",
      _type: "project",
      title: "Fieldnote",
      slug: { _type: "slug", current: "fieldnote" },
      tagline:
        "A markdown-first note app that syncs to your own Git repository.",
      coverImage: img(a["proj-fieldnote"], "Fieldnote editor"),
      gallery: [],
      problem: [
        block(
          "Note apps lock your writing into proprietary silos. Developers already have a versioned, portable store they trust: Git."
        ),
      ],
      solution: [
        block(
          "Fieldnote is a local-first markdown editor that commits to a repo you own. Notes are plain files; sync is a git push; history is git log. The app adds search, backlinks, and a fast editor on top."
        ),
      ],
      features: [
        "Plain markdown files in your own repository",
        "Full-text search with instant preview",
        "Backlinks and a local graph view",
        "Works fully offline; syncs when you are",
      ],
      architecture: [
        block(
          "A Tauri shell around a React editor, with a Rust core handling the git operations and file watching. Search is a local SQLite FTS index rebuilt incrementally on save."
        ),
      ],
      challenges: [
        block(
          "Merge conflicts in prose are nastier than in code. Fieldnote resolves at the paragraph level and shows a side-by-side picker only when both sides touched the same paragraph."
        ),
      ],
      lessons: [
        block("Files are a feature. Users trust what they can see in Finder."),
      ],
      technologies: [tech("React"), tech("TypeScript")],
      categories: [cat("project", "Open Source")],
      tags: ["local-first", "markdown", "desktop"],
      githubUrl: "https://github.com/mubashshir/fieldnote",
      featured: false,
      status: "in-progress",
      startedAt: "2025-04-01",
      orderRank: 3,
      seo: { _type: "seo" },
    },
    {
      _id: "project-lens",
      _type: "project",
      title: "Lens",
      slug: { _type: "slug", current: "lens" },
      tagline:
        "Visual regression testing that reviews itself — CI screenshots, AI-triaged diffs.",
      coverImage: img(a["proj-lens"], "Lens diff review interface"),
      gallery: [],
      problem: [
        block(
          "Visual regression suites cry wolf: anti-aliasing shifts and animation frames bury the one real regression in a hundred noisy diffs."
        ),
      ],
      solution: [
        block(
          "Lens classifies diffs before a human sees them — rendering noise is auto-dismissed with a confidence score, real layout changes get ranked by blast radius. Review queues shrank 90% in the pilot project."
        ),
      ],
      features: [
        "Perceptual diffing tuned for font and AA noise",
        "Auto-triage with confidence scores and audit trail",
        "GitHub PR annotations with inline before/after",
      ],
      architecture: [
        block(
          "Playwright captures screenshots in CI, a Python service scores diffs with a small vision model, and results land as PR checks via a GitHub App."
        ),
      ],
      challenges: [
        block(
          "Trust is the product: one wrongly auto-dismissed regression kills adoption. Lens keeps a full audit trail and defaults to human review below a high confidence bar."
        ),
      ],
      lessons: [
        block(
          "Automation earns trust incrementally — ship the audit log before the autopilot."
        ),
      ],
      technologies: [tech("Python"), tech("TypeScript"), tech("Docker")],
      categories: [cat("project", "Web App")],
      tags: ["testing", "ci", "ai"],
      githubUrl: "https://github.com/mubashshir/lens",
      featured: false,
      status: "live",
      startedAt: "2023-05-01",
      completedAt: "2023-12-20",
      orderRank: 4,
      seo: { _type: "seo" },
    },
    {
      _id: "project-relay",
      _type: "project",
      title: "Relay",
      slug: { _type: "slug", current: "relay" },
      tagline:
        "Self-hosted webhooks infrastructure with retries, replay, and a paper trail.",
      coverImage: img(a["proj-relay"], "Relay delivery dashboard"),
      gallery: [],
      problem: [
        block(
          "Every backend reinvents webhook delivery — and gets retries, signatures, and idempotency subtly wrong until a customer notices missing events."
        ),
      ],
      solution: [
        block(
          "Relay is a drop-in delivery service: your app publishes an event once, Relay handles signing, exponential backoff, dead-letter queues, and gives ops a UI to inspect and replay any delivery."
        ),
      ],
      features: [
        "At-least-once delivery with exponential backoff and DLQ",
        "HMAC signing with key rotation",
        "One-click replay from the delivery log",
      ],
      architecture: [
        block(
          "Go service on PostgreSQL with SKIP LOCKED job queues — no extra broker to operate. A small React dashboard reads the same tables."
        ),
        codeBlock(
          "sql",
          `-- Claim the next batch of due deliveries
UPDATE deliveries SET locked_at = now()
WHERE id IN (
  SELECT id FROM deliveries
  WHERE due_at <= now() AND locked_at IS NULL
  ORDER BY due_at
  LIMIT 100
  FOR UPDATE SKIP LOCKED
)
RETURNING *;`,
          "claim.sql"
        ),
      ],
      challenges: [
        block(
          "Exactly-once is a lie; idempotency keys plus at-least-once is the honest contract. Documenting that clearly saved every integration conversation."
        ),
      ],
      lessons: [
        block(
          "Boring infrastructure (PostgreSQL as a queue) beats exciting infrastructure you have to babysit."
        ),
      ],
      technologies: [
        tech("Go"),
        tech("PostgreSQL"),
        tech("Docker"),
        tech("React"),
      ],
      categories: [cat("project", "Open Source"), cat("project", "SaaS")],
      tags: ["infrastructure", "webhooks", "go"],
      githubUrl: "https://github.com/mubashshir/relay",
      featured: false,
      status: "archived",
      startedAt: "2022-06-01",
      completedAt: "2023-01-15",
      orderRank: 5,
      seo: { _type: "seo" },
    }
  )

  // ── Blog posts ────────────────────────────────────────────────────
  docs.push(
    {
      _id: "post-cache-components",
      _type: "post",
      title: "Taming Next.js Cache Components in production",
      slug: { _type: "slug", current: "taming-nextjs-cache-components" },
      excerpt:
        "Cache Components flips Next.js caching from implicit to explicit. Here's the mental model that made it click, and the patterns we now use for CMS-backed sites.",
      coverImage: img(a["post-cache"], "Abstract cache diagram"),
      body: [
        block(
          "Next.js 16's Cache Components model inverts the old defaults: nothing is cached unless you say so, and everything request-time must live inside a Suspense boundary. It sounds stricter — because it is — and that strictness is exactly what makes it predictable."
        ),
        block("The mental model", "h2"),
        block(
          "Think of every route as a static shell with holes. Cached functions fill the shell at build or revalidation time; Suspense boundaries mark the holes that stream at request time. The build fails if you leak request-time data outside a hole — which turns a whole class of production surprises into compile errors."
        ),
        codeBlock(
          "typescript",
          `export async function getPost(slug: string) {
  'use cache'
  cacheTag('content:post', \`content:post:\${slug}\`)
  cacheLife('days') // safety net — the webhook does the real work
  return repository.getPostBySlug(slug)
}`,
          "post-service.ts"
        ),
        block("Tag discipline", "h2"),
        block(
          "Tags are your invalidation API, so treat them like one: a single constants module, collection tags plus per-slug detail tags, and a webhook that maps CMS document types to tags. String drift between the service and the webhook is the bug you'll hunt at 2am."
        ),
        ...bullets([
          "Cache at the data-service level, not the page level",
          "One tag constants module shared by services and webhooks",
          "cacheLife as a self-healing fallback, webhooks for instant updates",
        ]),
        block(
          "The payoff: our CMS-backed pages serve fully static shells, editors see changes seconds after publish, and the Sanity API dashboard shows nearly zero runtime requests."
        ),
      ],
      categories: [cat("blog", "Engineering")],
      tags: ["nextjs", "caching", "performance"],
      publishedAt: "2026-05-14T09:00:00Z",
      featured: true,
      seo: { _type: "seo" },
    },
    {
      _id: "post-cms-agnostic",
      _type: "post",
      title: "A CMS-agnostic content layer in three interfaces",
      slug: { _type: "slug", current: "cms-agnostic-content-layer" },
      excerpt:
        "Your UI shouldn't know which CMS you use. Domain models, one repository port, and a rich-text AST are enough to make the CMS a swappable detail.",
      coverImage: img(a["post-cms"], "Layered architecture diagram"),
      body: [
        block(
          "Every CMS migration horror story has the same root cause: CMS types leaked everywhere. The fix is boring, old-school layering — and it costs less than you'd think."
        ),
        block("Three pieces", "h2"),
        ...bullets([
          "Domain models: plain serializable types the UI renders",
          "A repository interface: every read the app needs, in domain terms",
          "One adapter per CMS: queries + mappers, nothing else knows it exists",
        ]),
        codeBlock(
          "typescript",
          `export interface ContentRepository {
  getProfile(): Promise<Profile | null>
  listProjects(): Promise<ProjectSummary[]>
  getPostBySlug(slug: string): Promise<Post | null>
  // ...
}`,
          "content-repository.ts"
        ),
        block("The rich-text boundary", "h2"),
        block(
          "Rich text is where abstractions go to die — Portable Text, Lexical, and friends are all proprietary. Normalize to a small AST at the adapter boundary (paragraphs, headings with ids, lists, code, images) and hand-roll one renderer. Swapping CMS becomes a mapping exercise, not a UI rewrite."
        ),
        block(
          "We swapped a client project from one CMS to another in four days with this setup. The UI diff was zero lines."
        ),
      ],
      categories: [cat("blog", "Engineering")],
      tags: ["architecture", "cms", "clean-architecture"],
      publishedAt: "2026-03-02T09:00:00Z",
      featured: false,
      seo: { _type: "seo" },
    },
    {
      _id: "post-motion",
      _type: "post",
      title: "Animations that respect people (and Lighthouse)",
      slug: { _type: "slug", current: "animations-that-respect-people" },
      excerpt:
        "Premium motion isn't about more animation — it's about discipline. A practical system: transform-only, entrance-once, and reduced-motion as a first-class path.",
      coverImage: img(a["post-motion"], "Motion blur abstract"),
      body: [
        block(
          "The sites that feel expensive — Linear, Vercel, Stripe — animate less than you think. What they have is a system: consistent easing, one entrance choreography, and nothing that fights the scroll."
        ),
        block("The rules", "h2"),
        ...bullets([
          "Animate transform and opacity only; blur on entrances, sparingly",
          "Reveal once — nothing re-animates when the user scrolls back up",
          "One continuously-running animation per viewport, maximum",
          "Reduced motion is a real code path, not an afterthought",
        ]),
        codeBlock(
          "tsx",
          `<MotionConfig reducedMotion="user">
  <m.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
  />
</MotionConfig>`,
          "reveal.tsx"
        ),
        block(
          'MotionConfig\'s reducedMotion="user" gives you blanket coverage for transform animations; JS-driven effects like magnetic buttons still need an explicit useReducedMotion check. Test with the OS setting on — if content is unreadable, your initial states are wrong.'
        ),
      ],
      categories: [cat("blog", "Tutorials")],
      tags: ["motion", "accessibility", "css"],
      publishedAt: "2026-01-20T09:00:00Z",
      featured: false,
      seo: { _type: "seo" },
    },
    {
      _id: "post-ts-domain",
      _type: "post",
      title: "TypeScript tricks for honest domain models",
      slug: { _type: "slug", current: "typescript-domain-models" },
      excerpt:
        "Discriminated unions, template literal types, and satisfies — three features that make illegal states unrepresentable in your domain layer.",
      coverImage: img(a["post-ts"], "Type system abstract"),
      body: [
        block(
          "A domain model earns its keep when invalid data can't exist. TypeScript gives you the tools; most codebases just don't use them."
        ),
        block("Discriminated unions over optional soup", "h2"),
        codeBlock(
          "typescript",
          `// ❌ Anything goes
type Media = { image?: Image; videoUrl?: string }

// ✅ Exactly one shape at a time
type Media =
  | { kind: "image"; image: Image }
  | { kind: "video"; url: string; poster?: Image }`,
          "media.ts"
        ),
        block(
          "The renderer switch over kind is exhaustive — add a variant and the compiler lists every place that needs handling."
        ),
        block("satisfies for config", "h2"),
        codeBlock(
          "typescript",
          `export const tags = {
  post: "content:post",
  postDetail: (slug: string) => \`content:post:\${slug}\`,
} as const satisfies Record<string, string | ((s: string) => string)>`,
          "cache-tags.ts"
        ),
        block(
          "You keep literal types for autocomplete and get shape-checking — the best of both `as const` and annotations."
        ),
      ],
      categories: [cat("blog", "Tutorials")],
      tags: ["typescript", "patterns"],
      publishedAt: "2025-11-08T09:00:00Z",
      featured: false,
      seo: { _type: "seo" },
    },
    {
      _id: "post-career",
      _type: "post",
      title: "Six years in: what I'd tell my junior self",
      slug: { _type: "slug", current: "six-years-in" },
      excerpt:
        "No frameworks, no hot takes — just the five things that actually compounded over six years of building for the web.",
      coverImage: img(a["post-career"], "Winding road"),
      body: [
        block(
          "Some lessons only land in retrospect. These five compounded more than any framework I learned."
        ),
        block("Write it down", "h2"),
        block(
          "The engineers who level up fastest write: design docs, postmortems, even three-line PR descriptions. Writing is thinking with a paper trail — and the paper trail is how strangers learn to trust your judgment."
        ),
        block("Boring tech, exciting problems", "h2"),
        block(
          "Chasing novel infrastructure taught me ops; choosing boring infrastructure shipped products. Save your innovation budget for the problem domain."
        ),
        block("Own a slice end to end", "h2"),
        block(
          "Nothing grew me faster than being responsible for a feature from database schema to easing curve. Full-stack isn't a job title, it's a habit of not stopping at the boundary."
        ),
        block(
          "The rest: ask the question you think is stupid (it never is), and take the vacation — the codebase will still be there."
        ),
      ],
      categories: [cat("blog", "Career")],
      tags: ["career", "reflection"],
      publishedAt: "2025-09-15T09:00:00Z",
      featured: false,
      seo: { _type: "seo" },
    }
  )

  // ── Education / Certifications / Achievements / Testimonials ─────
  docs.push(
    {
      _id: "education-mumbai",
      _type: "education",
      institution: "University of Mumbai",
      url: "https://mu.ac.in",
      logo: img(a["edu-1"], "University of Mumbai crest"),
      degree: "B.E.",
      field: "Computer Engineering",
      startDate: "2014-08-01",
      endDate: "2018-05-31",
      grade: "First class with distinction",
      summary:
        "Focused on distributed systems and HCI. Led the web team for the annual tech fest, which is where the frontend obsession started.",
    },
    {
      _id: "education-nptel",
      _type: "education",
      institution: "NPTEL / IIT Madras",
      url: "https://nptel.ac.in",
      logo: img(a["edu-2"], "NPTEL logo"),
      degree: "Certificate program",
      field: "Design and Analysis of Algorithms",
      startDate: "2017-01-01",
      endDate: "2017-05-31",
      grade: "Top 5%",
    },
    {
      _id: "certification-aws-saa",
      _type: "certification",
      title: "AWS Certified Solutions Architect — Associate",
      issuer: "Amazon Web Services",
      issueDate: "2024-04-10",
      expiryDate: "2027-04-10",
      credentialId: "AWS-SAA-0042",
      credentialUrl: "https://aws.amazon.com/verification",
      skills: ["aws", "architecture", "networking"],
    },
    {
      _id: "certification-gcp-ace",
      _type: "certification",
      title: "Google Cloud Associate Cloud Engineer",
      issuer: "Google Cloud",
      issueDate: "2023-02-20",
      expiryDate: "2026-02-20",
      credentialId: "GCP-ACE-1187",
      credentialUrl: "https://cloud.google.com/certification",
      skills: ["gcp", "kubernetes", "devops"],
    },
    {
      _id: "certification-cka",
      _type: "certification",
      title: "Certified Kubernetes Administrator",
      issuer: "Cloud Native Computing Foundation",
      issueDate: "2025-01-15",
      expiryDate: "2028-01-15",
      credentialId: "CKA-2025-3391",
      credentialUrl: "https://www.cncf.io/training/certification/cka/",
      skills: ["kubernetes", "containers", "operations"],
    },
    {
      _id: "achievement-oss",
      _type: "achievement",
      title: "1,000+ GitHub stars across open-source projects",
      date: "2025-06-01",
      description:
        "Atlas UI and Relay crossed a combined 1,000 stars, with contributions merged from 40+ community developers.",
      url: "https://github.com/mubashshir",
    },
    {
      _id: "achievement-hackathon",
      _type: "achievement",
      title: "Winner, Smart India Hackathon",
      date: "2017-04-01",
      description:
        "Led a four-person team building an offline-first health records app for rural clinics; won the national round out of 300 teams.",
    },
    {
      _id: "achievement-speaker",
      _type: "achievement",
      title: "Speaker, React India",
      date: "2024-11-22",
      description:
        '"Local-first is a UX feature" — a talk on optimistic UI and conflict resolution patterns, delivered to 800 attendees.',
      url: "https://www.reactindia.io",
    },
    {
      _id: "testimonial-priya",
      _type: "testimonial",
      quote:
        "Mubashshir is the rare engineer who argues from the user's seat. He rebuilt our dashboard's information architecture before touching a line of styling — and retention followed.",
      authorName: "Priya Nair",
      authorRole: "Product Lead",
      authorCompany: "Nimbus Labs",
      avatar: img(a["avatar-t1"], "Priya Nair"),
      relationship: "Worked together at Nimbus Labs",
      featured: true,
      date: "2021-03-15",
    },
    {
      _id: "testimonial-daniel",
      _type: "testimonial",
      quote:
        "He shipped our storefront two weeks early and it scored 100 on every Lighthouse category on launch day. I stopped double-checking his estimates after the first month.",
      authorName: "Daniel Okoye",
      authorRole: "Founder",
      authorCompany: "Pixelforge client",
      avatar: img(a["avatar-t2"], "Daniel Okoye"),
      relationship: "Client project",
      featured: true,
      date: "2022-08-02",
    },
    {
      _id: "testimonial-sana",
      _type: "testimonial",
      quote:
        "The design system Mubashshir built outlived three redesigns. That's the highest compliment infrastructure can get.",
      authorName: "Sana Kapoor",
      authorRole: "Engineering Manager",
      authorCompany: "Cloudmates",
      avatar: img(a["avatar-t3"], "Sana Kapoor"),
      relationship: "Current manager at Cloudmates",
      featured: true,
      date: "2025-02-10",
    },
    {
      _id: "testimonial-arjun",
      _type: "testimonial",
      quote:
        "As a junior on his team, I learned more from his PR reviews in six months than from two years of tutorials. Patient, specific, and always about the why.",
      authorName: "Arjun Mehta",
      authorRole: "Software Engineer",
      authorCompany: "Cloudmates",
      avatar: img(a["avatar-t4"], "Arjun Mehta"),
      relationship: "Mentee at Cloudmates",
      featured: false,
      date: "2024-12-01",
    }
  )

  return docs
}
