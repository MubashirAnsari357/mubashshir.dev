import { defineField, defineType } from "sanity"

export const availability = defineType({
  name: "availability",
  title: "Availability",
  type: "object",
  fields: [
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Available for work", value: "available" },
          { title: "Open to offers", value: "open-to-offers" },
          { title: "Not available", value: "unavailable" },
        ],
      },
      initialValue: "available",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: 'Shown in the hero badge, e.g. "Available for work".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "showInHero",
      title: "Show badge in hero",
      type: "boolean",
      initialValue: true,
    }),
  ],
})
