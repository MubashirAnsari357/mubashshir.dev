import { defineArrayMember, defineField, defineType } from "sanity"

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Site name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "siteUrl",
      title: "Site URL",
      type: "url",
      description: "Canonical origin, e.g. https://your-site.vercel.app",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "titleTemplate",
      title: "Title template",
      type: "string",
      description: '"%s" is replaced with the page title.',
      initialValue: "%s — Mubashshir Ansari",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Default meta description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "defaultOgImage",
      title: "Default social share image",
      type: "customImage",
    }),
    defineField({
      name: "locale",
      title: "Locale",
      type: "string",
      initialValue: "en_US",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site settings" }
    },
  },
})
