import type { FileAsset } from "./image"

export interface Resume {
  file: FileAsset
  label: string
  /** ISO datetime. */
  updatedAt: string
}
