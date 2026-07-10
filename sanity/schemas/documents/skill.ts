import { defineField, defineType } from "sanity"

export const skill = defineType({
  name: "skill",
  title: "Skill",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "level",
      title: "Proficiency (1–5)",
      type: "number",
      options: {
        list: [1, 2, 3, 4, 5],
        layout: "radio",
        direction: "horizontal",
      },
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "customImage",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      options: { filter: 'kind == "skill"' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "orderRank",
      title: "Sort order",
      type: "number",
      initialValue: 0,
    }),
  ],
  orderings: [
    {
      title: "Sort order",
      name: "orderRankAsc",
      by: [{ field: "orderRank", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", subtitle: "category.name", media: "icon" },
  },
})
