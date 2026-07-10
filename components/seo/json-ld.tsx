import type { Thing, WithContext } from "schema-dts"

/**
 * Typed Schema.org JSON-LD. `<` is escaped per the Next.js guidance to
 * prevent script-context injection from CMS-sourced strings.
 */
export function JsonLd<T extends Thing>({ data }: { data: WithContext<T> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
