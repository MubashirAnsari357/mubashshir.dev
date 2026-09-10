/** Portable Text + reference builders for seed content. */

let keyCounter = 0
const k = () => `seed${(keyCounter++).toString(36)}`

export const span = (text: string, marks: string[] = []) => ({
  _type: "span" as const,
  _key: k(),
  text,
  marks,
})

export const block = (
  text: string,
  style: "normal" | "h2" | "h3" | "h4" | "blockquote" = "normal"
) => ({
  _type: "block" as const,
  _key: k(),
  style,
  markDefs: [],
  children: [span(text)],
})

export const bullets = (items: string[]) =>
  items.map((text) => ({
    _type: "block" as const,
    _key: k(),
    style: "normal" as const,
    listItem: "bullet" as const,
    level: 1,
    markDefs: [],
    children: [span(text)],
  }))

export const codeBlock = (
  language: string,
  code: string,
  filename?: string
) => ({
  _type: "code" as const,
  _key: k(),
  language,
  code,
  ...(filename ? { filename } : {}),
})

export const ref = (id: string) => ({
  _type: "reference" as const,
  _key: k(),
  _ref: id,
})

export const singleRef = (id: string) => ({
  _type: "reference" as const,
  _ref: id,
})

/** Image field value pointing at an uploaded asset. */
export const img = (assetId: string, alt: string, caption?: string) => ({
  _type: "customImage" as const,
  asset: { _type: "reference" as const, _ref: assetId },
  alt,
  ...(caption ? { caption } : {}),
})

export interface ImageSpec {
  key: string
  width: number
  height: number
  /**
   * Path under scripts/seed-data for real artwork (company logos). Without
   * one the seed uploads a picsum placeholder at the given dimensions.
   */
  file?: string
}

export const imageUrl = ({ key, width, height }: ImageSpec) =>
  `https://picsum.photos/seed/${key}/${width}/${height}`
