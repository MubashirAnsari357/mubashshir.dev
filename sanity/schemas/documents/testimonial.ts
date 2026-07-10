import { defineField, defineType } from "sanity"

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorName",
      title: "Author",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorRole",
      title: "Author role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorCompany",
      title: "Author company",
      type: "string",
    }),
    defineField({
      name: "avatar",
      title: "Avatar",
      type: "customImage",
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn URL",
      type: "url",
    }),
    defineField({
      name: "relationship",
      title: "Relationship",
      type: "string",
      description: 'e.g. "Worked together at Acme".',
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
    }),
  ],
  preview: {
    select: { title: "authorName", subtitle: "authorRole", media: "avatar" },
  },
})
