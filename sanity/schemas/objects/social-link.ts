import { defineField, defineType } from "sanity"

export const socialLink = defineType({
  name: "socialLink",
  title: "Social link",
  type: "object",
  fields: [
    defineField({
      name: "platform",
      title: "Platform",
      type: "string",
      options: {
        list: [
          { title: "GitHub", value: "github" },
          { title: "LinkedIn", value: "linkedin" },
          { title: "X (Twitter)", value: "x" },
          { title: "Email", value: "email" },
          { title: "Website", value: "website" },
          { title: "YouTube", value: "youtube" },
          { title: "Other", value: "other" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) =>
        rule.required().uri({ scheme: ["http", "https", "mailto"] }),
    }),
    defineField({
      name: "handle",
      title: "Handle",
      type: "string",
      description: "e.g. @mubashshir",
    }),
  ],
  preview: {
    select: { title: "label", subtitle: "url" },
  },
})
