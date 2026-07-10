import { defineArrayMember, defineField, defineType } from "sanity"

export const experience = defineType({
  name: "experience",
  title: "Experience",
  type: "document",
  fields: [
    defineField({
      name: "company",
      title: "Company",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "companyUrl",
      title: "Company website",
      type: "url",
    }),
    defineField({
      name: "logo",
      title: "Company logo",
      type: "customImage",
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "employmentType",
      title: "Employment type",
      type: "string",
      options: {
        list: [
          { title: "Full-time", value: "full-time" },
          { title: "Part-time", value: "part-time" },
          { title: "Contract", value: "contract" },
          { title: "Freelance", value: "freelance" },
          { title: "Internship", value: "internship" },
        ],
      },
      initialValue: "full-time",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "workMode",
      title: "Work mode",
      type: "string",
      options: {
        list: [
          { title: "Remote", value: "remote" },
          { title: "Hybrid", value: "hybrid" },
          { title: "On-site", value: "onsite" },
        ],
      },
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
    }),
    defineField({
      name: "startDate",
      title: "Start date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isCurrent",
      title: "Current position",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "date",
      hidden: ({ parent }) => Boolean(parent?.isCurrent),
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const parent = context.parent as { isCurrent?: boolean } | undefined
          if (!parent?.isCurrent && !endDate) {
            return "End date is required unless this is the current position"
          }
          return true
        }),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      of: [
        defineArrayMember({ type: "reference", to: [{ type: "technology" }] }),
      ],
    }),
  ],
  orderings: [
    {
      title: "Start date (newest first)",
      name: "startDateDesc",
      by: [{ field: "startDate", direction: "desc" }],
    },
  ],
  preview: {
    select: { title: "role", subtitle: "company", media: "logo" },
  },
})
