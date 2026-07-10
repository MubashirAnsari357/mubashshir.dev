"use client"

import { codeInput } from "@sanity/code-input"
import { visionTool } from "@sanity/vision"
import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"

import { schemaTypes } from "@/sanity/schemas"
import { SINGLETON_TYPES } from "@/sanity/schemas/singletons"
import { structure } from "@/sanity/structure"

// Fallbacks keep `next build` alive before credentials exist (e.g. CI without
// vars). Real misconfiguration is caught by config/env.ts, which requires
// these on every page that touches content.
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder"
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production"

export default defineConfig({
  name: "portfolio",
  title: "Portfolio",
  projectId,
  dataset,
  basePath: "/studio",
  plugins: [structureTool({ structure }), visionTool(), codeInput()],
  schema: { types: schemaTypes },
  document: {
    // Singletons: no create/delete/duplicate, no "new document" entry.
    actions: (input, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? input.filter(
            ({ action }) =>
              !!action &&
              ["publish", "discardChanges", "restore", "unpublish"].includes(
                action
              )
          )
        : input,
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global"
        ? prev.filter((template) => !SINGLETON_TYPES.has(template.templateId))
        : prev,
  },
})
