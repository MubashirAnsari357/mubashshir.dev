import { defineArrayMember, defineField, defineType } from "sanity"

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "story", title: "Case study" },
    { name: "meta", title: "Meta" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      group: "content",
      description: "One-liner for cards. Max 160 characters.",
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "customImage",
      group: "content",
      description:
        "Optional. Without one, cards and the case-study page render text-first — no empty image slot.",
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({ type: "customImage" }),
        defineArrayMember({ type: "videoEmbed" }),
      ],
    }),
    defineField({
      name: "problem",
      title: "Problem",
      type: "blockContent",
      group: "story",
    }),
    defineField({
      name: "solution",
      title: "Solution",
      type: "blockContent",
      group: "story",
    }),
    defineField({
      name: "features",
      title: "Key features",
      type: "array",
      group: "story",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "architecture",
      title: "Architecture",
      type: "blockContent",
      group: "story",
    }),
    defineField({
      name: "challenges",
      title: "Challenges",
      type: "blockContent",
      group: "story",
    }),
    defineField({
      name: "lessons",
      title: "Lessons learned",
      type: "blockContent",
      group: "story",
    }),
    defineField({
      name: "technologies",
      title: "Technologies",
      type: "array",
      group: "meta",
      of: [
        defineArrayMember({ type: "reference", to: [{ type: "technology" }] }),
      ],
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      group: "meta",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "category" }],
          options: { filter: 'kind == "project"' },
        }),
      ],
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      group: "meta",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "githubUrl",
      title: "GitHub URL",
      type: "url",
      group: "meta",
    }),
    defineField({
      name: "demoUrl",
      title: "Live demo URL",
      type: "url",
      group: "meta",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      group: "meta",
      initialValue: false,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "meta",
      options: {
        list: [
          { title: "Live", value: "live" },
          { title: "In progress", value: "in-progress" },
          { title: "Archived", value: "archived" },
        ],
      },
      initialValue: "live",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startedAt",
      title: "Started",
      type: "date",
      group: "meta",
    }),
    defineField({
      name: "completedAt",
      title: "Completed",
      type: "date",
      group: "meta",
    }),
    defineField({
      name: "orderRank",
      title: "Sort order",
      type: "number",
      group: "meta",
      initialValue: 0,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Sort order",
      name: "orderRankAsc",
      by: [{ field: "orderRank", direction: "asc" }],
    },
    {
      title: "Featured first",
      name: "featuredDesc",
      by: [
        { field: "featured", direction: "desc" },
        { field: "orderRank", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "tagline", media: "coverImage" },
  },
})
