import { defineField, defineType } from "sanity"

export const resume = defineType({
  name: "resume",
  title: "Résumé",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: 'Download button text, e.g. "Download résumé".',
      initialValue: "Download résumé",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "file",
      title: "PDF file",
      type: "file",
      options: { accept: ".pdf" },
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare() {
      return { title: "Résumé" }
    },
  },
})
