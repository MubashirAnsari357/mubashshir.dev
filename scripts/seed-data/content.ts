import { block, bullets, img, ref, singleRef, type ImageSpec } from "./helpers"

/**
 * Seed content based on Mubashshir Ansari's actual résumé (July 2026).
 * Images are picsum placeholders — replace them in the Studio. Case-study
 * prose expands the résumé bullet points; edit freely in the Studio.
 */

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
  "skill-python",
  "skill-docker",
  "skill-kubernetes",
  "skill-ci-cd",
  "skill-figma",
  "technology-docker",
  "technology-graphql",
  "technology-python",
  "technology-go",
  "technology-sanity",
  "technology-prisma",
  // project category with no remaining projects
  "category-project-open-source",
]

const TECHNOLOGIES = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Redis",
  "Socket.IO",
  "LangChain",
  "Twilio",
  "Stripe",
  "AWS",
  "Google Cloud",
  "Tailwind CSS",
  "React Native",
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
  { name: "Next.js", category: "Frontend", level: 5 },
  { name: "React", category: "Frontend", level: 5 },
  { name: "TypeScript", category: "Frontend", level: 4 },
  { name: "Tailwind CSS", category: "Frontend", level: 5 },
  { name: "shadcn/ui", category: "Frontend", level: 5 },
  { name: "MUI", category: "Frontend", level: 4 },
  { name: "Redux", category: "Frontend", level: 4 },
  { name: "React Native", category: "Frontend", level: 3 },
  { name: "Node.js", category: "Backend", level: 5 },
  { name: "Express.js", category: "Backend", level: 5 },
  { name: "Socket.IO", category: "Backend", level: 4 },
  { name: "LangChain", category: "Backend", level: 4 },
  { name: "BullMQ", category: "Backend", level: 3 },
  { name: "REST APIs", category: "Backend", level: 5 },
  { name: "MongoDB", category: "Database", level: 5 },
  { name: "PostgreSQL", category: "Database", level: 4 },
  { name: "MySQL", category: "Database", level: 4 },
  { name: "Redis", category: "Database", level: 3 },
  { name: "Supabase", category: "Database", level: 4 },
  { name: "Prisma", category: "Database", level: 4 },
  { name: "AWS", category: "DevOps & Cloud", level: 3 },
  { name: "Google Cloud", category: "DevOps & Cloud", level: 3 },
  { name: "Firebase", category: "DevOps & Cloud", level: 4 },
  { name: "PM2", category: "DevOps & Cloud", level: 4 },
  { name: "Nginx", category: "DevOps & Cloud", level: 3 },
  { name: "Twilio", category: "Tools", level: 4 },
  { name: "Stripe", category: "Tools", level: 4 },
  { name: "VAPI", category: "Tools", level: 4 },
  { name: "Qdrant", category: "Tools", level: 3 },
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
    headline: "Software Engineer",
    shortBio:
      "Full-stack engineer with ~2 years of experience shipping AI-powered CRMs, voice agents, scheduling platforms, and learning systems. I care about intuitive user experiences and applications that stay fast under real-world load.",
    about: [
      block(
        "I'm a software engineer at Cloudmate Technologies in Ahmedabad, working across the full stack — Next.js and React on the front, Node.js services behind them, and whatever the product needs in between: real-time sockets, AI pipelines, telephony, or payment flows."
      ),
      block(
        "In under two years I've built and shipped five production systems end to end: a multi-tenant lead-management CRM with AI-powered lead capture, an AI voice-agent platform for insurance agencies, a live counselor-booking portal, and a SCORM learning management system. Most of them I built solo — from schema design to deployment on EC2 and Cloud Run."
      ),
      block("How I work", "h2"),
      ...bullets([
        "Ship end to end — owning a feature from database schema to the last UI state is the fastest way to learn",
        "Real-time and AI features are products, not demos: they need fallbacks, rate limits, and observability",
        "Continuous learning over comfort — every project here uses something I didn't know the year before",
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
      "Portfolio of Mubashshir Ansari — software engineer building AI-powered, full-stack web products with Next.js, Node.js, and friends.",
    keywords: [
      "software engineer",
      "full-stack developer",
      "next.js",
      "react",
      "node.js",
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
        "Building and deploying full-stack products end to end — an LMS portal, the UHC booking platform, AI voice agents, InsureI, and a lead management system — using Next.js, Node.js, MongoDB, PostgreSQL, and Supabase.",
      highlights: [
        "Shipped five production systems, most of them built solo end to end",
        "Implemented real-time features with Socket.IO and AI workflows with LangGraph & LangChain",
        "Own deployments on AWS EC2 and Google Cloud Run using PM2 and Nginx",
      ],
      technologies: [
        tech("Next.js"),
        tech("Node.js"),
        tech("MongoDB"),
        tech("PostgreSQL"),
        tech("Supabase"),
        tech("Socket.IO"),
        tech("LangChain"),
      ],
    },
    {
      _id: "experience-techholding",
      _type: "experience",
      company: "Tech Holding",
      companyUrl: "https://www.techholding.co",
      logo: img(a["exp-pixelforge"], "Tech Holding logo"),
      role: "Software Engineer Intern",
      employmentType: "internship",
      workMode: "onsite",
      location: "Ahmedabad, India",
      startDate: "2024-01-01",
      endDate: "2024-04-30",
      isCurrent: false,
      summary:
        "Full-stack development on Showcase — designing and implementing user interfaces on the frontend while optimizing backend functionality for performance.",
      highlights: [
        "Contributed across both frontend and backend of a production application",
      ],
      technologies: [tech("React"), tech("Node.js")],
    },
    {
      _id: "experience-freelance",
      _type: "experience",
      company: "Freelance",
      logo: img(a["exp-freelance"], "Freelance logo"),
      role: "Frontend Developer",
      employmentType: "freelance",
      workMode: "remote",
      location: "Remote",
      startDate: "2023-09-01",
      endDate: "2023-12-31",
      isCurrent: false,
      summary:
        "Developed JBM, a React Native mobile application for an Australia-based client, including PayPal payment integration.",
      highlights: [
        "Delivered a cross-platform mobile app with integrated payments for an international client",
      ],
      technologies: [tech("React Native")],
    }
  )

  // ── Projects (from the résumé) ────────────────────────────────────
  docs.push(
    {
      _id: "project-lead-management",
      _type: "project",
      title: "Lead Management System",
      slug: { _type: "slug", current: "lead-management-system" },
      tagline:
        "A multi-tenant SaaS CRM with a unified inbox and AI-powered lead capture from Gmail and Outlook.",
      coverImage: img(a["proj-devflow"], "Lead Management System dashboard"),
      gallery: [
        img(a["proj-devflow-g1"], "Unified inbox view"),
        img(a["proj-devflow-g2"], "Campaign builder"),
      ],
      problem: [
        block(
          "Sales teams lose leads in the gap between channels: enquiries arrive by email and SMS, get answered from personal inboxes, and never make it into the CRM. Manually copying prospect details across tools is slow, error-prone, and impossible to report on."
        ),
      ],
      solution: [
        block(
          "A multi-tenant CRM that captures leads automatically: incoming Gmail and Outlook mail flows in through Google Pub/Sub and Microsoft Graph subscriptions, and an AI extraction pipeline turns raw email threads into structured leads. Everything lands in one unified inbox — email and SMS side by side — with campaigns, calendars, and billing built in."
        ),
      ],
      features: [
        "AI lead extraction from Gmail/Outlook via Pub/Sub + Microsoft Graph",
        "Unified inbox for email + SMS in a single timeline",
        "Scheduled and event-based campaigns",
        "Google/Microsoft calendar integration for smart availability and appointment booking",
        "Full RBAC access control per tenant",
        "Stripe subscription billing",
      ],
      architecture: [
        block(
          "Next.js frontend on Supabase (Postgres, auth, storage). Mail providers push change notifications through Google Pub/Sub and Microsoft Graph webhooks; a processing pipeline fetches new messages, runs LangChain extraction, and writes structured leads. Twilio handles the SMS leg of the inbox, Stripe the billing, and role-based access control gates every tenant boundary."
        ),
      ],
      challenges: [
        block(
          "Webhook-driven mail sync is unforgiving: Graph subscriptions expire, Pub/Sub redelivers, and both providers throttle. Idempotent message processing and careful subscription-renewal jobs turned an unreliable firehose into a dependable pipeline."
        ),
      ],
      lessons: [
        block(
          "Multi-tenancy is a design constraint, not a feature — RBAC, data isolation, and billing all get dramatically simpler when tenancy is modeled correctly from the first migration."
        ),
      ],
      technologies: [
        tech("Next.js"),
        tech("Supabase"),
        tech("Twilio"),
        tech("LangChain"),
        tech("Stripe"),
        tech("Google Cloud"),
      ],
      categories: [cat("project", "SaaS"), cat("project", "AI")],
      tags: ["crm", "ai", "multi-tenant", "email"],
      featured: true,
      status: "in-progress",
      startedAt: "2025-08-01",
      orderRank: 0,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: a multi-tenant SaaS CRM with AI lead capture from Gmail/Outlook, unified email + SMS inbox, campaigns, and Stripe billing.",
      },
    },
    {
      _id: "project-insurei",
      _type: "project",
      title: "InsureI",
      slug: { _type: "slug", current: "insurei" },
      tagline:
        "An AI voice-agent platform that answers calls, takes messages, and books appointments for insurance agencies.",
      coverImage: img(a["proj-atlas"], "InsureI voice agent dashboard"),
      gallery: [img(a["proj-atlas-g1"], "InsureI call flow configuration")],
      problem: [
        block(
          "Small insurance agencies miss calls constantly — after hours, during meetings, in busy seasons. Every missed call is a missed policy, and hiring reception coverage for unpredictable call volume doesn't pencil out."
        ),
      ],
      solution: [
        block(
          "InsureI puts an AI voice agent on the agency's phone line. Built on VAPI, it answers calls, takes structured messages, transfers to available agents, and books appointments directly into Google or Microsoft calendars. A knowledge-base builder lets each agency upload its own documents; embeddings stored in Qdrant give the agent accurate, contextual answers about that agency's actual policies."
        ),
      ],
      features: [
        "AI voice agent for call answering, message taking, and transfers",
        "Smart routing automations based on business hours and agent availability",
        "Knowledge-base builder with embeddings stored in Qdrant for contextual answers",
        "Appointment booking synced to Google/Microsoft calendars",
        "Stripe subscription billing with customer plans",
      ],
      architecture: [
        block(
          "Next.js on Supabase, with VAPI handling the voice layer and Twilio the telephony. Uploaded documents are chunked and embedded through a LangChain pipeline into Qdrant; the voice agent retrieves against that store mid-call. Calendar sync and availability checks run against the Google and Microsoft APIs."
        ),
      ],
      challenges: [
        block(
          "Voice is the least forgiving interface: latency that would be fine in a chat UI feels broken on a phone call. Keeping retrieval fast enough for natural conversation meant aggressive prompt and context-window budgeting, and pre-warming the knowledge store per agency."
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
        tech("Twilio"),
        tech("LangChain"),
        tech("Stripe"),
      ],
      categories: [cat("project", "SaaS"), cat("project", "AI")],
      tags: ["voice-ai", "rag", "telephony", "insurance"],
      featured: true,
      status: "live",
      startedAt: "2025-04-01",
      completedAt: "2025-07-31",
      orderRank: 1,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: InsureI, an AI voice-agent platform for insurance agencies — VAPI voice AI, Qdrant-backed knowledge bases, and calendar-integrated booking.",
      },
    },
    {
      _id: "project-uhc",
      _type: "project",
      title: "UHC Booking Portal",
      slug: { _type: "slug", current: "uhc-booking-portal" },
      tagline:
        "A counselor appointment scheduling portal with live booking that makes double-booking impossible.",
      coverImage: img(a["proj-pulse"], "UHC scheduling calendar"),
      gallery: [],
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
        "Counselor/caseworker schedule management by location and date",
        "Real-time slot locking via Socket.IO — concurrent agents can't double-book",
        "Twilio IVR + SMS for booking confirmations and appointment actions",
        "Secure document handling on AWS S3",
        "Email notifications via Mailgun",
      ],
      architecture: [
        block(
          "Next.js with RizzUI on the frontend, PostgreSQL through Prisma ORM behind it. A Socket.IO layer broadcasts slot state to every connected agent; Twilio drives the IVR and SMS flows; S3 stores documents and Mailgun delivers email."
        ),
      ],
      challenges: [
        block(
          "Concurrent booking is a distributed-locking problem wearing a calendar UI. Getting the slot-state machine right — holds, expirations, confirmations — across many simultaneous socket connections took careful transaction design in Postgres."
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
        tech("Twilio"),
        tech("Socket.IO"),
        tech("AWS"),
      ],
      categories: [cat("project", "Web App")],
      tags: ["scheduling", "realtime", "telephony"],
      featured: false,
      status: "live",
      startedAt: "2024-10-01",
      completedAt: "2025-01-31",
      orderRank: 2,
      seo: {
        _type: "seo",
        metaDescription:
          "Case study: a counselor appointment portal with Socket.IO live booking, Twilio IVR/SMS confirmations, and Prisma/PostgreSQL scheduling.",
      },
    },
    {
      _id: "project-lms",
      _type: "project",
      title: "Learning Management System",
      slug: { _type: "slug", current: "learning-management-system" },
      tagline:
        "A SCORM-compliant LMS with a custom course builder and full learning analytics.",
      coverImage: img(a["proj-fieldnote"], "LMS course builder"),
      gallery: [],
      problem: [
        block(
          "The organization needed instructor-built training that worked with industry-standard SCORM packages and simpler custom courses — plus real visibility into who actually completed what, for how long, and with what results."
        ),
      ],
      solution: [
        block(
          "A staff portal where instructors author courses either as SCORM modules or as custom courses built from images, video, audio, links, and quizzes. Students get a clean learning view with personal history; staff get complete session and progress tracking with exportable reporting."
        ),
      ],
      features: [
        "SCORM module support alongside a custom course builder (images, video, audio, links, quizzes)",
        "Complete session + progress tracking: time spent, page views, progress %, completion",
        "Lock/unlock course flow for sequenced learning paths",
        "Full reporting system with PDF / Excel export",
        "Student portal with personal learning history",
      ],
      architecture: [
        block(
          "Next.js with MUI on the frontend and MongoDB through Mongoose for course, session, and progress data. NextAuth handles authentication, SCORM packages are served from AWS S3, and Mailgun sends notifications. Progress events stream into per-session documents that power the analytics and exports."
        ),
      ],
      challenges: [
        block(
          "SCORM is a 20-year-old standard with sharp edges — runtime API quirks, packaging inconsistencies, and completion-status semantics that vary by authoring tool. Building a tracking layer that reconciled SCORM's runtime data with the custom courses' native events into one consistent analytics model was the hard part."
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
      orderRank: 3,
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
        "Five production systems in under two years — mostly solo. The lessons that compounded, from an engineer still early in the journey.",
      coverImage: img(a["post-career"], "Winding road"),
      body: [
        block(
          "In my first two years as a software engineer I shipped five production systems — a CRM, a voice-AI platform, a booking portal, an LMS. Most of them solo, end to end. These are the lessons that actually compounded."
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
          "Every project used something I didn't know the year before: SCORM, Pub/Sub, vector stores, telephony. The trick is pairing the new thing with boring foundations — Postgres, queues, plain HTTP — so only one part of the system is an experiment at a time."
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
      logo: img(a["edu-1"], "GLS University logo"),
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
      logo: img(a["edu-2"], "St. Xavier's College crest"),
      degree: "BCA",
      field: "Computer Applications",
      startDate: "2019-07-01",
      endDate: "2022-05-31",
      grade: "80.75%",
    }
  )

  return docs
}
