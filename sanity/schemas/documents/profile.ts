import { defineField, defineType } from "sanity"

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "headline",
      title: "Headline",
      type: "string",
      description: 'Professional title, e.g. "Full-stack engineer".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortBio",
      title: "Short bio",
      type: "text",
      rows: 3,
      description: "One paragraph for the hero. Max 280 characters.",
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "about",
      title: "About",
      type: "blockContent",
      description: "Full story for the about page.",
    }),
    defineField({
      name: "avatar",
      title: "Portrait",
      type: "customImage",
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: "availability",
      title: "Availability",
      type: "availability",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "headline", media: "avatar" },
  },
})
