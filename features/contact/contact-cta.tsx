import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Container } from "@/components/ds/container"
import { CopyButton } from "@/components/ds/copy-button"
import { Magnetic } from "@/components/motion/magnetic"
import { Reveal } from "@/components/motion/reveal"
import { Button } from "@/components/ui/button"
import { getProfile } from "@/lib/content/services/profile-service"

export async function ContactCta() {
  const profile = await getProfile()
  if (!profile) return null

  return (
    <section aria-label="Contact call to action" className="py-24 md:py-32">
      <Container>
        <Reveal>
          <div className="noise relative overflow-hidden rounded-3xl bg-aurora px-6 py-16 text-center card-shine md:py-24">
            <p className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
              What&apos;s next
            </p>
            <h2 className="mx-auto mt-4 max-w-xl text-gradient-fade text-display font-semibold text-balance">
              Let&apos;s build something{" "}
              <em className="font-display font-normal italic">great</em>{" "}
              together
            </h2>
            <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
              Have a project in mind, a role to fill, or just want to say hi? My
              inbox is open.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Magnetic>
                <Button
                  size="lg"
                  className="h-11 px-5 text-sm"
                  render={<Link href="/contact" />}
                >
                  Get in touch
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </Magnetic>
              <span className="inline-flex items-center gap-1 font-mono text-sm text-muted-foreground">
                {profile.email}
                <CopyButton value={profile.email} label="Copy email address" />
              </span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
