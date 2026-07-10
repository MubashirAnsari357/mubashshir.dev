import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"
import { Container } from "./container"

interface SectionProps {
  id?: string
  /** Mono uppercase kicker above the heading, e.g. "Selected work". */
  eyebrow?: string
  /** Heading; pass JSX to serif-italicize an accent word. */
  title?: React.ReactNode
  description?: string
  children: React.ReactNode
  className?: string
}

/** Shared section shell — consistent rhythm, eyebrow + heading pattern. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionProps) {
  const headingId = id ? `${id}-heading` : undefined
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-24 md:py-32", className)}
    >
      <Container>
        {(eyebrow || title) && (
          <Reveal className="mb-12 max-w-2xl md:mb-16">
            {eyebrow && (
              <p className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                <span aria-hidden className="h-px w-6 bg-brand" />
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                id={headingId}
                className="mt-4 text-gradient-fade text-display font-semibold text-balance"
              >
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-body-lg text-pretty text-muted-foreground">
                {description}
              </p>
            )}
          </Reveal>
        )}
        {children}
      </Container>
    </section>
  )
}
