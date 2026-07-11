import { defineField, defineType } from "sanity"

export const navItem = defineType({
  name: "navItem",
  title: "Navigation item",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "href",
      title: "Link",
      type: "string",
      description: "Internal path (/projects) or full URL.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "external",
      title: "Opens in new tab",
      type: "boolean",
      initialValue: false,
    }),
  ],
})
