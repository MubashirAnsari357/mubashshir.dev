import { defineArrayMember, defineField, defineType } from "sanity"

export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  fields: [
    defineField({
      name: "main",
      title: "Main navigation",
      type: "array",
      of: [defineArrayMember({ type: "navItem" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "footer",
      title: "Footer navigation",
      type: "array",
      of: [defineArrayMember({ type: "navItem" })],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Navigation" }
    },
  },
})
