import { block, bullets, img, ref, singleRef, type ImageSpec } from "./helpers"

/**
 * Seed content based on Mubashshir Ansari's actual résumé (September 2026).
 * Company and institution logos come from scripts/seed-data/logos — the real
 * Cloudmate, Tech Holding, GLS and St. Xavier's marks, plus a brand-coloured
 * tile for freelance work. The remaining images (portrait, OG card, blog
 * covers) are picsum placeholders; replace them in the Studio.
 * Projects ship without cover art (the field is optional — cards render
 * text-first).
 */

/** Every image the seed uploads (picsum placeholders, deterministic seeds). */
export const IMAGE_SPECS: ImageSpec[] = [
  { key: "avatar", width: 900, height: 900 },
  { key: "og-default", width: 1200, height: 630 },
  {
    key: "exp-cloudmates",
    width: 400,
    height: 400,
    file: "logos/cloudmate.png",
  },
  {
    key: "exp-techholding",
    width: 400,
    height: 400,
    file: "logos/tech-holding.png",
  },
  {
    key: "exp-freelance",
    width: 400,
    height: 400,
    file: "logos/freelance.png",
  },
  { key: "post-cache", width: 1600, height: 900 },
  { key: "post-cms", width: 1600, height: 900 },
  { key: "post-motion", width: 1600, height: 900 },
  { key: "post-ts", width: 1600, height: 900 },
  { key: "post-career", width: 1600, height: 900 },
  { key: "edu-gls", width: 400, height: 400, file: "logos/gls-university.png" },
  {
    key: "edu-xaviers",
    width: 400,
    height: 400,
    file: "logos/st-xaviers.png",
  },
]

/**
 * Documents from earlier seed revisions that no longer exist — the seed
 * deletes these so re-runs converge on the current content set.
 */
export const REMOVED_IDS = [
  // fictional projects replaced by real ones
  "project-devflow",
  "project-atlas",
  "project-pulse",
  "project-fieldnote",
  "project-lens",
  "project-relay",
  // renamed to the product's actual name (EzyAgent)
  "project-lead-management",
  // fictional experience
  "experience-pixelforge",
  "experience-nimbus",
  // fictional credentials/testimonials (add real ones in the Studio)
  "certification-aws-saa",
  "certification-gcp-ace",
  "certification-cka",
  "achievement-oss",
  "achievement-hackathon",
  "achievement-speaker",
  "testimonial-priya",
  "testimonial-daniel",
  "testimonial-sana",
  "testimonial-arjun",
  // fictional education
  "education-mumbai",
  "education-nptel",
  // skills/technologies not on the résumé
  "skill-motion",
  "skill-graphql",
  "skill-go",
  "skill-figma",
  "skill-python",
  "skill-kubernetes",
  "skill-ci-cd",
  "technology-graphql",
  "technology-python",
  "technology-go",
  "technology-sanity",
  // project category with no remaining projects
  "category-project-open-source",
]

const TECHNOLOGIES = [
  "Next.js",
  "React",
  "React Native",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Fastify",
  "Express.js",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "MongoDB",
  "MySQL",
  "Redis",
  "BullMQ",
  "NATS JetStream",
  "Socket.IO",
  "LangChain",
  "LangGraph",
  "Qdrant",
  "OpenAI",
  "VAPI",
  "Twilio",
  "Stripe",
  "Docker",
  "Terraform",
  "Turborepo",
  "AWS",
  "Google Cloud",
  "Tailwind CSS",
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
  { name: "AI", kind: "skill", order: 3 },
  { name: "DevOps & Cloud", kind: "skill", order: 4 },
  { name: "Tools", kind: "skill", order: 5 },
  { name: "Web App", kind: "project", order: 0 },
  { name: "SaaS", kind: "project", order: 1 },
  { name: "AI", kind: "project", order: 2 },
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
  { name: "TypeScript", category: "Frontend", level: 5 },
  { name: "React", category: "Frontend", level: 5 },
  { name: "Next.js", category: "Frontend", level: 5 },
  { name: "Tailwind CSS", category: "Frontend", level: 5 },
  { name: "shadcn/ui", category: "Frontend", level: 5 },
  { name: "TanStack Query", category: "Frontend", level: 4 },
  { name: "Zustand", category: "Frontend", level: 4 },
  { name: "Redux", category: "Frontend", level: 4 },
  { name: "React Native", category: "Frontend", level: 4 },
  { name: "MUI", category: "Frontend", level: 4 },
  { name: "Zod", category: "Frontend", level: 4 },
  { name: "Node.js", category: "Backend", level: 5 },
  { name: "NestJS", category: "Backend", level: 4 },
  { name: "Fastify", category: "Backend", level: 4 },
  { name: "Express.js", category: "Backend", level: 5 },
  { name: "REST APIs", category: "Backend", level: 5 },
  { name: "Event-driven architecture", category: "Backend", level: 4 },
  { name: "NATS JetStream", category: "Backend", level: 4 },
  { name: "BullMQ", category: "Backend", level: 4 },
  { name: "Server-Sent Events", category: "Backend", level: 4 },
  { name: "Socket.IO", category: "Backend", level: 4 },
  { name: "WebRTC", category: "Backend", level: 3 },
  { name: "PostgreSQL", category: "Database", level: 5 },
  { name: "Prisma", category: "Database", level: 5 },
  { name: "Row-Level Security", category: "Database", level: 4 },
  { name: "Supabase", category: "Database", level: 4 },
  { name: "MongoDB", category: "Database", level: 4 },
  { name: "Redis", category: "Database", level: 4 },
  { name: "MySQL", category: "Database", level: 3 },
  { name: "OpenAI Realtime API", category: "AI", level: 4 },
  { name: "LangChain", category: "AI", level: 4 },
  { name: "LangGraph", category: "AI", level: 4 },
  { name: "RAG pipelines", category: "AI", level: 4 },
  { name: "Qdrant", category: "AI", level: 3 },
  { name: "VAPI", category: "AI", level: 4 },
  { name: "Google Cloud", category: "DevOps & Cloud", level: 4 },
  { name: "Docker", category: "DevOps & Cloud", level: 4 },
  { name: "GitHub Actions", category: "DevOps & Cloud", level: 4 },
  { name: "Turborepo", category: "DevOps & Cloud", level: 4 },
  { name: "Terraform", category: "DevOps & Cloud", level: 3 },
  { name: "AWS", category: "DevOps & Cloud", level: 3 },
  { name: "Nginx", category: "DevOps & Cloud", level: 3 },
  { name: "PM2", category: "DevOps & Cloud", level: 4 },
  { name: "Stripe", category: "Tools", level: 4 },
  { name: "Twilio", category: "Tools", level: 4 },
  { name: "Microsoft Graph", category: "Tools", level: 4 },
  { name: "Firebase", category: "Tools", level: 3 },
  { name: "Git", category: "Tools", level: 5 },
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
    headline: "Software Engineer — Full-Stack & AI Product Development",
    shortBio:
      "Full-stack engineer with 2+ years shipping production SaaS end to end — schema design through CI/CD. Lead developer on a multi-service healthcare platform, and sole developer of an insurance CRM and an AI voice platform live with paying customers.",
    about: [
      block(
        "I'm a software engineer at Cloudmate Technologies in Ahmedabad. I work across the whole stack — NestJS and Fastify services, React and Next.js portals, PostgreSQL underneath — and I've spent the last two years taking products from an empty schema to production traffic."
      ),
      block(
        "Right now I'm lead developer on VytaRx, a franchise clinic and pharmacy platform: four independently deployable services over isolated databases, an event backbone built on the transactional outbox pattern, and franchise tenancy enforced in the database with Row-Level Security. I own the architecture, the engineering standards, and the code review."
      ),
      block(
        "I'm also the sole developer of EzyAgent, a multi-tenant insurance CRM live with 20 agencies and handling roughly 20,000 customer messages a month across email and SMS, with a companion React Native app on both stores. Before that I built InsureI, an AI voice agent platform still answering over 5,000 calls a month for 15 agencies with no human pickup."
      ),
      block("How I work", "h2"),
      ...bullets([
        "Own the whole slice — schema, API, UI, pipeline, and the 2am page; that's the fastest way to actually learn a system",
        "Put invariants where they can't be bypassed: tenancy in the database, boundaries in CI, not in reviewer memory",
        "Events over shared tables — services publish facts, they don't read each other's databases",
        "AI and real-time features are products, not demos: they need fallbacks, idempotency, rate limits, and observability",
      ]),
      block(
        "Away from the keyboard I make posters, read, and poke at whatever new technology looks interesting this month. I speak English, Hindi, and Gujarati."
      ),
    ],
    avatar: img(a["avatar"], "Portrait of Mubashshir Ansari"),
    location: "Ahmedabad, India",
    email: "ansarimubashir000@gmail.com",
    availability: {
      _type: "availability",
      status: "open-to-offers",
      label: "Open to opportunities",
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
      "Portfolio of Mubashshir Ansari — software engineer building multi-tenant SaaS, AI voice products, and event-driven backends with TypeScript, NestJS, and Next.js.",
    keywords: [
      "software engineer",
      "full-stack developer",
      "typescript",
      "next.js",
      "nestjs",
      "multi-tenant saas",
      "ahmedabad",
      "portfolio",
    ],
    defaultOgImage: img(
      a["og-default"],
      "Mubashshir Ansari — software engineer"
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
        url: "https://github.com/MubashirAnsari357",
        handle: "@MubashirAnsari357",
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
        platform: "email",
        label: "Email",
        url: "mailto:ansarimubashir000@gmail.com",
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
      _id: `skill-${s.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/-+$/, "")}`,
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
      company: "Cloudmate Technologies",
      companyUrl: "https://cloudmates.co",
      logo: img(a["exp-cloudmates"], "Cloudmate Technologies logo"),
      role: "Software Engineer",
      employmentType: "full-time",
      workMode: "onsite",
      location: "Ahmedabad, India",
      startDate: "2024-05-01",
      isCurrent: true,
      endDate: null,
      summary:
        "Lead developer on VytaRx, a multi-service franchise clinic and pharmacy platform, and sole developer of EzyAgent and InsureI — two products live with paying insurance agencies. I own the architecture, the engineering standards, and the code review.",
      highlights: [
        "Lead developer on VytaRx: four event-driven services over isolated PostgreSQL databases, three React portals, and franchise tenancy enforced with Row-Level Security",
        "Sole developer of EzyAgent, a multi-tenant insurance CRM live with 20 agencies and roughly 20,000 customer messages a month",
        "Primary developer of InsureI, an AI voice platform answering over 5,000 calls a month for 15 agencies",
        "Set the engineering standard — review-blocking rules enforced in CI with ESLint import boundaries, commitlint, lint-staged and migration guards",
        "Built the GCP delivery pipeline: Terraform-provisioned infrastructure, quality gates, Artifact Registry images, migration jobs and smoke tests on every merge",
      ],
      technologies: [
        tech("NestJS"),
        tech("Fastify"),
        tech("Next.js"),
        tech("React"),
        tech("PostgreSQL"),
        tech("Prisma"),
        tech("NATS JetStream"),
        tech("Terraform"),
        tech("Google Cloud"),
      ],
    },
    {
      _id: "experience-techholding",
      _type: "experience",
      company: "Tech Holding",
      companyUrl: "https://www.techholding.co",
      logo: img(a["exp-techholding"], "Tech Holding logo"),
      role: "Software Engineer Intern",
      employmentType: "internship",
      workMode: "onsite",
      location: "Ahmedabad, India",
      startDate: "2024-01-01",
      endDate: "2024-04-30",
      isCurrent: false,
      summary:
        "Full-stack contributor on Showcase — built React interfaces and Node.js API endpoints, and profiled backend queries to cut page load times.",
      highlights: [
        "Contributed across both frontend and backend of a production application",
      ],
      technologies: [tech("React"), tech("Node.js")],
    },
    {
      _id: "experience-freelance",
      _type: "experience",
      company: "Freelance",
      logo: img(a["exp-freelance"], "Freelance frontend development"),
      role: "Frontend Developer",
      employmentType: "freelance",
      workMode: "remote",
      location: "Remote",
      startDate: "2023-09-01",
      endDate: "2023-12-31",
      isCurrent: false,
      summary:
        "Built and delivered JBM, a React Native mobile app with PayPal payment integration, for an Australia-based client.",
      highlights: [
        "Delivered a cross-platform mobile app with integrated payments for an international client",
      ],
      technologies: [tech("React Native")],
    }
  )

  // ── Projects (from the résumé) ────────────────────────────────────
  docs.push(
    {
      _id: "project-vytarx",
      _type: "project",
      title: "VytaRx",
      slug: { _type: "slug", current: "vytarx" },
      tagline:
        "A franchise clinic and pharmacy platform built as four event-driven services, with tenancy enforced in the database.",
      problem: [
        block(
          "A franchise clinic and pharmacy network runs on shared software but not on shared data: every franchise sees only its own patients, prescriptions and stock, and a single leak across that boundary is a regulatory incident rather than a bug report. Build that as one service over one database and the isolation lives in application code — exactly where it is easiest to forget."
        ),
      ],
      solution: [
        block(
          "Four independently deployable services, each over its own PostgreSQL database, serving three React portals from a Turborepo monorepo. Cross-service traffic is events only: no service reads another's database and no foreign key crosses a boundary. Franchise multi-tenancy is enforced by Row-Level Security with least-privilege connection roles per service, and readiness probes assert policy coverage before a container takes traffic."
        ),
      ],
      features: [
        "Four independently deployable services over isolated PostgreSQL databases — events only across boundaries",
        "Transactional outbox event backbone: a fact and its outbox row commit together, workers relay to NATS JetStream for durable delivery",
        "Live portal updates over Server-Sent Events, driven by a commit-time pg_notify instead of polling",
        "Franchise multi-tenancy in the database: Row-Level Security plus least-privilege connection roles per service",
        "Readiness probes that assert RLS policy coverage and refuse traffic on a gap",
        "Pharmacy fulfilment with line-level allocation across branches and short-TTL FEFO stock holds, so an order no single branch can cover is split rather than held",
        "A stock ledger where every movement is a posting, never a direct update",
        "Terraform-provisioned GCP pipeline — quality gates, Artifact Registry images, migration jobs, then workers, APIs, portals and smoke tests on every merge",
      ],
      architecture: [
        block(
          "NestJS and Fastify services on Cloud Run, each owning a private PostgreSQL database through Prisma. A write and its outbox row commit in one transaction; relay workers publish to NATS JetStream for durable delivery, while a commit-time pg_notify on the same row pushes Server-Sent Events to the portals, so screens update live without polling. Redis and BullMQ carry scheduled and background work, and three React portals share types, UI and lint rules through the Turborepo monorepo."
        ),
      ],
      challenges: [
        block(
          "A silent cross-tenant leak is the worst failure this system can have, and tests only cover the paths you thought to write. Moving the guarantee into the database — RLS policies plus a readiness probe that refuses traffic when a table's policy coverage has a gap — turns a leak into a failed deploy instead of a discovery months later."
        ),
      ],
      lessons: [
        block(
          "Standards that depend on reviewer memory decay. Codifying the review-blocking rules and enforcing them in CI — ESLint import boundaries, commit format, migration guards — is what actually kept the architecture intact as the codebase and the team grew."
        ),
      ],
      technologies: [
        tech("NestJS"),
        tech("Fastify"),
        tech("React"),
        tech("PostgreSQL"),
        tech("Prisma"),
        tech("NATS JetStream"),
        tech("Terraform"),
        tech("Google Cloud"),
      ],
      categories: [cat("project", "SaaS"), cat("project", "Web App")],
      tags: ["healthcare", "event-driven", "multi-tenant", "microservices"],
      featured: true,
      status: "in-progress",
      startedAt: "2026-08-01",
      orderRank: 0,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: VytaRx, a franchise clinic and pharmacy platform — four event-driven services, a transactional outbox on NATS JetStream, and Row-Level Security tenancy.",
      },
    },
    {
      _id: "project-ezyagent",
      _type: "project",
      title: "EzyAgent",
      slug: { _type: "slug", current: "ezyagent" },
      tagline:
        "A multi-tenant insurance CRM live with 20 agencies — unified inbox, workflow automation, and a realtime AI assistant.",
      problem: [
        block(
          "Insurance agencies lose work in the gaps between their tools: enquiries arrive by email and SMS and get answered from personal inboxes, renewals live in spreadsheets, ACORD forms get retyped, and none of it is reportable. Every agency also needs hard walls around its data — a book of business cannot be one query bug away from a competitor's."
        ),
      ],
      solution: [
        block(
          "One CRM covering the insurance domain end to end — leads, customers, policies and renewals, insurers, ACORD generation, certificates of insurance, e-signatures and a document vault — on a multi-tenant PostgreSQL schema where isolation is enforced by Row-Level Security and custom JWT claims rather than by application code. A unified inbox pulls Gmail, Outlook, Yahoo and Twilio SMS into one timeline, workflow automation and campaigns run on cron-driven queue workers, and a realtime AI assistant answers over the tenant's own data through typed CRM tools."
        ),
      ],
      features: [
        "Multi-tenant PostgreSQL with RLS tenant isolation, custom JWT claims and granular role-and-permission RBAC",
        "Insurance domain end to end: leads, customers, policies, renewals, ACORD form generation with PDF field mapping, certificates of insurance, e-signatures and a document vault",
        "Unified inbox over Gmail (Pub/Sub push), Outlook (Microsoft Graph subscriptions), Yahoo (IMAP) and Twilio SMS, with thread reconstruction, reply parsing and bounce/suppression handling",
        "Visual workflow automation plus scheduled and event-triggered campaigns on cron-driven queue workers — appointment reminders, policy auto-renewal and cancellation, campaign delivery",
        "AI assistant on the OpenAI Realtime API over WebRTC, with SDP negotiated server-side so provider credentials never reach the client, and typed CRM tools that return structured UI instead of raw text",
        "React Native (Expo) app shipped to the App Store and Play Store, reusing the same server tool contract with push notifications and offline-tolerant caching",
        "Twilio browser calling with call history, and Stripe subscriptions with a metered usage wallet and auto-topup",
        "Zero-downtime migration off legacy CRMs through org-scoped mapping tables with rollback",
        "Reporting surface: sales goals, pipeline and funnel dashboards, activity feeds, PDF and Excel exports",
      ],
      architecture: [
        block(
          "Next.js and React 19 on Supabase Postgres, with tenancy pushed into the database: RLS policies read custom JWT claims, so every query is scoped whether or not the calling code remembers to scope it. Mail providers push change notifications through Google Pub/Sub and Microsoft Graph subscriptions into an idempotent sync pipeline; Twilio carries SMS and browser calling; Stripe handles subscriptions and the usage wallet. The assistant negotiates a WebRTC session with the OpenAI Realtime API server-side and calls typed CRM tools, and the Expo app reuses that same tool contract so voice behaves identically on web and mobile."
        ),
      ],
      challenges: [
        block(
          "Provider-driven mail sync is unforgiving — Graph subscriptions expire, Pub/Sub redelivers, IMAP misreports state, and all of them throttle. Idempotent processing keyed on provider message ids, plus renewal jobs that run ahead of expiry, turned an unreliable firehose into an inbox agents actually trust."
        ),
      ],
      lessons: [
        block(
          "Multi-tenancy is a constraint you accept in the first migration or pay for forever. Once isolation lives in the database, everything built after it — inbox, automation, billing, the AI assistant — inherits it for free."
        ),
      ],
      technologies: [
        tech("Next.js"),
        tech("React Native"),
        tech("TypeScript"),
        tech("Supabase"),
        tech("PostgreSQL"),
        tech("OpenAI"),
        tech("Twilio"),
        tech("Stripe"),
        tech("Google Cloud"),
      ],
      categories: [cat("project", "SaaS"), cat("project", "AI")],
      tags: ["crm", "multi-tenant", "insurance", "realtime-ai"],
      featured: true,
      status: "live",
      startedAt: "2025-08-01",
      orderRank: 1,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: EzyAgent, a multi-tenant insurance CRM live with 20 agencies — RLS tenant isolation, a unified Gmail/Outlook/SMS inbox, workflow automation, and an OpenAI Realtime assistant.",
      },
    },
    {
      _id: "project-insurei",
      _type: "project",
      title: "InsureI",
      slug: { _type: "slug", current: "insurei" },
      tagline:
        "An AI voice agent platform answering over 5,000 calls a month for 15 insurance agencies, with no human pickup.",
      problem: [
        block(
          "Small insurance agencies miss calls constantly — after hours, during meetings, in busy seasons. Every missed call is a missed policy, and staffing reception for unpredictable call volume doesn't pencil out."
        ),
      ],
      solution: [
        block(
          "An AI receptionist on the agency's phone line, answering 24/7: taking messages, booking appointments, and warm-transferring calls routed by business hours and live agent availability. A RAG knowledge base chunks and embeds the agency's own documents and crawled website content into Qdrant, so the agent answers from that agency's material rather than generic model knowledge."
        ),
      ],
      features: [
        "AI receptionist answering agency calls 24/7 — message taking, appointment booking and warm transfers",
        "Routing by business hours and live agent availability",
        "RAG knowledge base that chunks and embeds uploaded PDFs and DOCX plus crawled website content into Qdrant",
        "Provider-agnostic voice layer: RSA-signed internal tool webhooks, phone number registration and reusable assistant templates",
        "Google and Microsoft calendar sync for appointment booking",
        "Stripe subscriptions with plan-based feature gating, Slack notifications, and call analytics with per-call cost tracking",
      ],
      architecture: [
        block(
          "Next.js on Supabase, with VAPI handling the voice layer and Twilio the telephony. Uploaded documents and crawled pages are chunked and embedded through a LangChain pipeline into Qdrant; the agent retrieves against that store mid-call. Internal tool webhooks are RSA-signed so the voice provider can't be impersonated, and the whole voice layer is kept provider-agnostic behind assistant templates — swapping vendors is configuration, not a rewrite."
        ),
      ],
      challenges: [
        block(
          "Voice is the least forgiving interface: latency that would be fine in a chat UI feels broken on a phone call. Keeping retrieval fast enough for natural conversation meant aggressive prompt and context-window budgeting, and pre-warming each agency's knowledge store."
        ),
      ],
      lessons: [
        block(
          "RAG quality is a data problem before it's a model problem — the biggest answer-quality wins came from better document chunking, not from touching the model."
        ),
      ],
      technologies: [
        tech("Next.js"),
        tech("Supabase"),
        tech("VAPI"),
        tech("Twilio"),
        tech("LangChain"),
        tech("LangGraph"),
        tech("Qdrant"),
        tech("Stripe"),
      ],
      categories: [cat("project", "SaaS"), cat("project", "AI")],
      tags: ["voice-ai", "rag", "telephony", "insurance"],
      featured: false,
      status: "live",
      startedAt: "2025-04-01",
      completedAt: "2025-08-31",
      orderRank: 2,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: InsureI, an AI voice agent platform for insurance agencies — VAPI voice AI, Qdrant-backed RAG knowledge bases, and calendar-integrated booking.",
      },
    },
    {
      _id: "project-uhc",
      _type: "project",
      title: "UHC Booking Portal",
      slug: { _type: "slug", current: "uhc-booking-portal" },
      tagline:
        "A counselor scheduling portal with live booking that makes double-booking impossible.",
      problem: [
        block(
          "Coordinating counselor and caseworker schedules across locations by phone and spreadsheet meant double-bookings, no-shows, and hours of admin work — with multiple agents scheduling into the same calendars at the same time."
        ),
      ],
      solution: [
        block(
          "A scheduling portal that manages counselor and caseworker availability by location and date, with Socket.IO-powered live booking: when several agents schedule simultaneously, slots lock in real time so double-booking simply can't happen. Twilio IVR and SMS handle confirmations and appointment actions automatically."
        ),
      ],
      features: [
        "Counselor and caseworker schedule management by location and date",
        "Real-time slot locking via Socket.IO — concurrent agents can't double-book",
        "Twilio IVR and SMS for booking confirmations and appointment actions",
        "Secure document storage on AWS S3",
        "Email notifications via Mailgun",
      ],
      architecture: [
        block(
          "Next.js on the frontend with PostgreSQL through Prisma ORM behind it. A Socket.IO layer broadcasts slot state to every connected agent; Twilio drives the IVR and SMS flows; S3 stores documents and Mailgun delivers email."
        ),
      ],
      challenges: [
        block(
          "Concurrent booking is a distributed-locking problem wearing a calendar UI. Getting the slot state machine right — holds, expirations, confirmations — across many simultaneous socket connections took careful transaction design in Postgres."
        ),
      ],
      lessons: [
        block(
          "Real-time UI is trust-critical: showing agents the same truth at the same moment eliminated an entire category of support tickets overnight."
        ),
      ],
      technologies: [
        tech("Next.js"),
        tech("PostgreSQL"),
        tech("Prisma"),
        tech("Socket.IO"),
        tech("Twilio"),
        tech("AWS"),
      ],
      categories: [cat("project", "Web App")],
      tags: ["scheduling", "realtime", "telephony"],
      featured: false,
      status: "live",
      startedAt: "2024-10-01",
      completedAt: "2025-01-31",
      orderRank: 3,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: a counselor appointment portal with Socket.IO live booking, Twilio IVR/SMS confirmations, and Prisma/PostgreSQL scheduling.",
      },
    },
    {
      _id: "project-lms",
      _type: "project",
      title: "SCORM Learning Platform",
      slug: { _type: "slug", current: "learning-management-system" },
      tagline:
        "A SCORM-compliant LMS with a custom course builder and session-level learning analytics.",
      problem: [
        block(
          "The organization needed instructor-built training that worked with industry-standard SCORM packages and simpler custom courses — plus real visibility into who actually completed what, for how long, and with what results."
        ),
      ],
      solution: [
        block(
          "A staff portal where instructors author courses either as SCORM modules or as custom courses built from images, video, audio, links and quizzes. Students get a clean learning view with personal history; staff get complete session and progress tracking with exportable reporting."
        ),
      ],
      features: [
        "SCORM module support alongside a custom course builder (images, video, audio, links, quizzes)",
        "Session and progress tracking: time spent, page views, progress percentage, completion",
        "Course lock/unlock flow for sequenced learning paths",
        "Reporting with PDF and Excel export",
        "Student portal with personal learning history",
      ],
      architecture: [
        block(
          "Next.js with MUI on the frontend and MongoDB through Mongoose for course, session and progress data. NextAuth handles authentication, SCORM packages are served from AWS S3, and Mailgun sends notifications. Progress events stream into per-session documents that power the analytics and exports."
        ),
      ],
      challenges: [
        block(
          "SCORM is a 20-year-old standard with sharp edges — runtime API quirks, packaging inconsistencies, and completion-status semantics that vary by authoring tool. Reconciling SCORM's runtime data with the custom courses' native events into one consistent analytics model was the hard part."
        ),
      ],
      lessons: [
        block(
          "Standards compliance is a spectrum: testing against real-world SCORM packages from day one beats reading the spec twice."
        ),
      ],
      technologies: [tech("Next.js"), tech("MongoDB"), tech("AWS")],
      categories: [cat("project", "Web App"), cat("project", "SaaS")],
      tags: ["lms", "scorm", "analytics", "education"],
      featured: false,
      status: "live",
      startedAt: "2024-06-01",
      completedAt: "2024-12-31",
      orderRank: 4,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: a SCORM-compliant learning management system with a custom course builder, session-level analytics, and PDF/Excel reporting.",
      },
    }
  )

  // ── Blog posts (sample writing — edit or replace in the Studio) ───
  docs.push(
    {
      _id: "post-cache-components",
      _type: "post",
      title: "Taming Next.js Cache Components in production",
      slug: { _type: "slug", current: "taming-nextjs-cache-components" },
      excerpt:
        "Cache Components flips Next.js caching from implicit to explicit. Here's the mental model that made it click, and the patterns I now use for CMS-backed sites.",
      coverImage: img(a["post-cache"], "Abstract cache diagram"),
      body: [
        block(
          "Next.js 16's Cache Components model inverts the old defaults: nothing is cached unless you say so, and everything request-time must live inside a Suspense boundary. It sounds stricter — because it is — and that strictness is exactly what makes it predictable."
        ),
        block("The mental model", "h2"),
        block(
          "Think of every route as a static shell with holes. Cached functions fill the shell at build or revalidation time; Suspense boundaries mark the holes that stream at request time. The build fails if you leak request-time data outside a hole — which turns a whole class of production surprises into compile errors."
        ),
        {
          _type: "code",
          _key: "seedcode1",
          language: "typescript",
          filename: "post-service.ts",
          code: `export async function getPost(slug: string) {
  'use cache'
  cacheTag('content:post', \`content:post:\${slug}\`)
  cacheLife('days') // safety net — the webhook does the real work
  return repository.getPostBySlug(slug)
}`,
        },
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
          "The payoff: CMS-backed pages serve fully static shells, editors see changes seconds after publish, and the API dashboard shows nearly zero runtime requests."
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
        {
          _type: "code",
          _key: "seedcode2",
          language: "typescript",
          filename: "content-repository.ts",
          code: `export interface ContentRepository {
  getProfile(): Promise<Profile | null>
  listProjects(): Promise<ProjectSummary[]>
  getPostBySlug(slug: string): Promise<Post | null>
  // ...
}`,
        },
        block("The rich-text boundary", "h2"),
        block(
          "Rich text is where abstractions go to die — every CMS has a proprietary format. Normalize to a small AST at the adapter boundary (paragraphs, headings with ids, lists, code, images) and hand-roll one renderer. Swapping CMS becomes a mapping exercise, not a UI rewrite."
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
        {
          _type: "code",
          _key: "seedcode3",
          language: "tsx",
          filename: "reveal.tsx",
          code: `<MotionConfig reducedMotion="user">
  <m.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
  />
</MotionConfig>`,
        },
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
        {
          _type: "code",
          _key: "seedcode4",
          language: "typescript",
          filename: "media.ts",
          code: `// ❌ Anything goes
type Media = { image?: Image; videoUrl?: string }

// ✅ Exactly one shape at a time
type Media =
  | { kind: "image"; image: Image }
  | { kind: "video"; url: string; poster?: Image }`,
        },
        block(
          "The renderer switch over kind is exhaustive — add a variant and the compiler lists every place that needs handling."
        ),
        block("satisfies for config", "h2"),
        {
          _type: "code",
          _key: "seedcode5",
          language: "typescript",
          filename: "cache-tags.ts",
          code: `export const tags = {
  post: "content:post",
  postDetail: (slug: string) => \`content:post:\${slug}\`,
} as const satisfies Record<string, string | ((s: string) => string)>`,
        },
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
      title: "What my first two years of shipping taught me",
      slug: { _type: "slug", current: "first-two-years-of-shipping" },
      excerpt:
        "Five production systems in two years — most of them solo, one of them mine to lead. The lessons that actually compounded.",
      coverImage: img(a["post-career"], "Winding road"),
      body: [
        block(
          "In my first two years as a software engineer I shipped five production systems — a multi-tenant CRM, an AI voice platform, a booking portal, an LMS, and now a multi-service healthcare platform I lead. Most of them solo, end to end. These are the lessons that actually compounded."
        ),
        block("Own the whole slice", "h2"),
        block(
          "Nothing accelerated my learning like being responsible for everything: schema design, API, UI, deployment, and the 2am bug. Full-stack isn't a job title — it's the habit of not stopping at the boundary of what you already know."
        ),
        block("Real-time and AI features are products, not demos", "h2"),
        block(
          "A voice agent that works in a demo and a voice agent that survives a Monday morning call queue are different systems. The gap is filled with fallbacks, rate limits, idempotency, and observability — the unglamorous 60% that turns a feature into a product."
        ),
        block("Learn in production, carefully", "h2"),
        block(
          "Every project used something I didn't know the year before: SCORM, Pub/Sub, vector stores, telephony, Row-Level Security, event sourcing. The trick is pairing the new thing with boring foundations — Postgres, queues, plain HTTP — so only one part of the system is an experiment at a time."
        ),
        block(
          "The rest: write things down, ask the question you think is stupid (it never is), and ship — feedback from real users beats another week of polish."
        ),
      ],
      categories: [cat("blog", "Career")],
      tags: ["career", "lessons"],
      publishedAt: "2025-09-15T09:00:00Z",
      featured: false,
      seo: { _type: "seo" },
    }
  )

  // ── Education (from the résumé) ───────────────────────────────────
  docs.push(
    {
      _id: "education-gls",
      _type: "education",
      institution: "GLS University",
      url: "https://www.glsuniversity.ac.in",
      logo: img(a["edu-gls"], "GLS University logo"),
      degree: "MSc IT",
      field: "Information Technology",
      startDate: "2022-07-01",
      endDate: "2024-05-31",
      grade: "78.57%",
      summary:
        "Postgraduate studies in information technology, completed alongside the Tech Holding internship and the start of my full-time role.",
    },
    {
      _id: "education-xaviers",
      _type: "education",
      institution: "St. Xavier's College (Autonomous)",
      url: "https://sxca.edu.in",
      logo: img(a["edu-xaviers"], "St. Xavier's College crest"),
      degree: "BCA",
      field: "Computer Applications",
      startDate: "2019-07-01",
      endDate: "2022-05-31",
      grade: "80.75%",
    }
  )

  return docs
}
