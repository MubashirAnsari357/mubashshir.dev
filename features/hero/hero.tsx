import Link from "next/link"
import { ArrowRight, FileDown } from "lucide-react"

import { AvailabilityBadge } from "@/components/ds/availability-badge"
import { Container } from "@/components/ds/container"
import { SocialLinks } from "@/components/ds/social-links"
import { AnimatedGradient } from "@/components/motion/animated-gradient"
import { BlurReveal } from "@/components/motion/blur-reveal"
import { Magnetic } from "@/components/motion/magnetic"
import {
  MouseParallax,
  ParallaxLayer,
} from "@/components/motion/mouse-parallax"
import { Reveal } from "@/components/motion/reveal"
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger"
import { TextReveal } from "@/components/motion/text-reveal"
import { Button } from "@/components/ui/button"
import type { Profile, Resume } from "@/lib/content/domain"
import { ScrollCue } from "./scroll-cue"

interface HeroProps {
  profile: Profile
  resume: Resume | null
}

export function Hero({ profile, resume }: HeroProps) {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      {/* Background stack: line grid → drifting orbs → grain, all parallaxed. */}
      <MouseParallax className="absolute inset-0">
        <ParallaxLayer depth={0.015} className="absolute inset-0">
          <div className="absolute inset-0 bg-grid-fade" />
        </ParallaxLayer>
        <ParallaxLayer depth={0.04} className="absolute inset-0">
          <AnimatedGradient />
        </ParallaxLayer>
      </MouseParallax>
      <div aria-hidden className="noise absolute inset-0" />

      <Container className="relative z-10 pt-28 pb-20">
        {profile.availability.showInHero && (
          <Reveal>
            <AvailabilityBadge
              status={profile.availability.status}
              label={profile.availability.label}
            />
          </Reveal>
        )}

        <h1 className="mt-8 text-display-xl font-semibold tracking-tight">
          <TextReveal
            text={profile.name}
            className="block text-gradient-fade"
          />
          <TextReveal
            text={profile.headline}
            delay={0.15}
            className="mt-3 block font-display text-[0.66em] font-normal tracking-normal text-muted-foreground italic"
          />
        </h1>

        <BlurReveal delay={0.35} className="mt-8 max-w-[54ch]">
          <p className="text-body-lg text-pretty text-muted-foreground">
            {profile.shortBio}
          </p>
        </BlurReveal>

        <StaggerGroup
          delay={0.5}
          className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-6"
        >
          <StaggerItem>
            <Magnetic>
              <Button
                size="lg"
                className="h-11 px-5 text-sm"
                render={<Link href="/projects" />}
              >
                View projects
                <ArrowRight
                  data-icon="inline-end"
                  className="transition-transform duration-300 group-hover/button:translate-x-0.5"
                />
              </Button>
            </Magnetic>
          </StaggerItem>
          {resume && (
            <StaggerItem>
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-5 text-sm"
                render={<a href="/resume" />}
              >
                <FileDown data-icon="inline-start" />
                {resume.label}
              </Button>
            </StaggerItem>
          )}
          <StaggerItem>
            <SocialLinks links={profile.socialLinks} className="sm:ml-2" />
          </StaggerItem>
        </StaggerGroup>
      </Container>

      <ScrollCue />
    </section>
  )
}
