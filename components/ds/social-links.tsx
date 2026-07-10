import type { ComponentType, SVGProps } from "react"
import { Globe, Link as LinkIcon, Mail } from "lucide-react"

import {
  GithubIcon,
  LinkedinIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/ds/brand-icons"
import { Magnetic } from "@/components/motion/magnetic"
import type { SocialLink, SocialPlatform } from "@/lib/content/domain"
import { cn } from "@/lib/utils"

const ICONS: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  email: Mail,
  website: Globe,
  youtube: YoutubeIcon,
  other: LinkIcon,
}

/** Magnetic icon row; 44px touch targets, labeled for screen readers. */
export function SocialLinks({
  links,
  className,
}: {
  links: SocialLink[]
  className?: string
}) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {links.map((link) => {
        const Icon = ICONS[link.platform] ?? LinkIcon
        const isMail = link.url.startsWith("mailto:")
        return (
          <li key={link.url}>
            <Magnetic>
              <a
                href={link.url}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noopener noreferrer"}
                aria-label={link.label}
                className="flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground md:size-9"
              >
                <Icon className="size-4.5" />
              </a>
            </Magnetic>
          </li>
        )
      })}
    </ul>
  )
}
