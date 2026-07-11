import { defineField, defineType } from "sanity"

export const technology = defineType({
  name: "technology",
  title: "Technology",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "customImage",
    }),
    defineField({
      name: "url",
      title: "Website",
      type: "url",
    }),
    defineField({
      name: "color",
      title: "Brand color",
      type: "string",
      description: "Optional hex color, e.g. #3178C6",
    }),
  ],
  orderings: [
    {
      title: "Name",
      name: "nameAsc",
      by: [{ field: "name", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", media: "icon" },
  },
})
