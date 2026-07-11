import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { MapPin } from "lucide-react"

import { Container } from "@/components/ds/container"
import { CopyButton } from "@/components/ds/copy-button"
import { SocialLinks } from "@/components/ds/social-links"
import { Reveal } from "@/components/motion/reveal"
import { TextReveal } from "@/components/motion/text-reveal"
import { ContactForm } from "@/features/contact/contact-form"
import { getProfile } from "@/lib/content/services/profile-service"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — projects, roles, or just a hello.",
  alternates: { canonical: "/contact" },
}

export default async function ContactPage() {
  const profile = await getProfile()
  if (!profile) notFound()

  return (
    <>
      <header className="relative overflow-hidden pt-40 pb-12 md:pb-16">
        <div aria-hidden className="absolute inset-0 bg-aurora" />
        <Container className="relative">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
            <span aria-hidden className="h-px w-6 bg-brand" />
            Contact
          </p>
          <h1 className="mt-4 text-display-lg font-semibold tracking-tight">
            <TextReveal text="Say" />{" "}
            <em className="font-display font-normal italic">
              <TextReveal text="hello" delay={0.15} />
            </em>
          </h1>
          <p className="mt-4 max-w-[52ch] text-body-lg text-pretty text-muted-foreground">
            Have a project in mind, a role to discuss, or a question about
            something I wrote? I read everything.
          </p>
        </Container>
      </header>

      <Container className="pb-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="space-y-8">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Prefer email?
                </p>
                <p className="mt-2 inline-flex items-center gap-1 font-mono text-sm">
                  {profile.email}
                  <CopyButton
                    value={profile.email}
                    label="Copy email address"
                  />
                </p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Elsewhere
                </p>
                <SocialLinks
                  links={profile.socialLinks}
                  className="mt-2 -ml-2"
                />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                  Based in
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4" />
                  {profile.location}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm email={profile.email} />
          </Reveal>
        </div>
      </Container>
    </>
  )
}
