import { defineArrayMember, defineField, defineType } from "sanity"

export const socialLinks = defineType({
  name: "socialLinks",
  title: "Social links",
  type: "document",
  fields: [
    defineField({
      name: "links",
      title: "Links",
      type: "array",
      of: [defineArrayMember({ type: "socialLink" })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    prepare() {
      return { title: "Social links" }
    },
  },
})
