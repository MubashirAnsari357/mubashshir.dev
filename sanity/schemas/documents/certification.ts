import { defineArrayMember, defineField, defineType } from "sanity"

export const certification = defineType({
  name: "certification",
  title: "Certification",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "issuer",
      title: "Issuer",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Issuer logo",
      type: "customImage",
    }),
    defineField({
      name: "issueDate",
      title: "Issue date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "expiryDate",
      title: "Expiry date",
      type: "date",
    }),
    defineField({
      name: "credentialId",
      title: "Credential ID",
      type: "string",
    }),
    defineField({
      name: "credentialUrl",
      title: "Verification URL",
      type: "url",
    }),
    defineField({
      name: "skills",
      title: "Skills",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
  ],
  orderings: [
    {
      title: "Issue date (newest first)",
      name: "issueDateDesc",
      by: [{ field: "issueDate", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "issuer", media: "logo" },
  },
})
