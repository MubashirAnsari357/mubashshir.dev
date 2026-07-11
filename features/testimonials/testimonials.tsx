import { FallbackImage } from "@/components/ds/fallback-image"
import { Marquee } from "@/components/ds/marquee"
import { initials } from "@/lib/utils"
import { Section } from "@/components/ds/section"
import { listTestimonials } from "@/lib/content/services/content-service"
import type { Testimonial } from "@/lib/content/domain"

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="w-[20rem] shrink-0 rounded-2xl p-6 card-shine sm:w-[24rem]">
      <blockquote className="text-sm leading-relaxed text-pretty">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        {testimonial.avatar && (
          <FallbackImage
            src={testimonial.avatar.url}
            alt=""
            width={36}
            height={36}
            fallbackText={initials(testimonial.authorName)}
            fallbackClassName="text-xs"
            className="size-9 rounded-full object-cover"
          />
        )}
        <div>
          <p className="text-sm font-medium">{testimonial.authorName}</p>
          <p className="text-xs text-muted-foreground">
            {testimonial.authorRole}
            {testimonial.authorCompany ? `, ${testimonial.authorCompany}` : ""}
          </p>
        </div>
      </figcaption>
    </figure>
  )
}

export async function Testimonials() {
  const testimonials = await listTestimonials()
  if (testimonials.length === 0) return null

  const mid = Math.ceil(testimonials.length / 2)
  const rows = [testimonials.slice(0, mid), testimonials.slice(mid)]

  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title={
        <>
          Kind <em className="font-display font-normal italic">words</em>
        </>
      }
    >
      <div className="space-y-4">
        {rows.map(
          (row, index) =>
            row.length > 0 && (
              <Marquee key={index} duration="70s" reverse={index === 1}>
                {row.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.id}
                    testimonial={testimonial}
                  />
                ))}
              </Marquee>
            )
        )}
      </div>
    </Section>
  )
}
