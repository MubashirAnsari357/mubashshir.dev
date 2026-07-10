import { defineArrayMember, defineField, defineType } from "sanity"

const CODE_LANGUAGES = [
  { title: "TypeScript", value: "typescript" },
  { title: "TSX", value: "tsx" },
  { title: "JavaScript", value: "javascript" },
  { title: "JSON", value: "json" },
  { title: "Bash", value: "bash" },
  { title: "CSS", value: "css" },
  { title: "HTML", value: "html" },
  { title: "Python", value: "python" },
  { title: "Go", value: "golang" },
  { title: "SQL", value: "sql" },
  { title: "YAML", value: "yaml" },
]

export const blockContent = defineType({
  name: "blockContent",
  title: "Rich text",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "H2", value: "h2" },
        { title: "H3", value: "h3" },
        { title: "H4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Code", value: "code" },
          { title: "Underline", value: "underline" },
          { title: "Strike", value: "strike-through" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            title: "Link",
            type: "object",
            fields: [
              defineField({
                name: "href",
                title: "URL",
                type: "url",
                validation: (rule) =>
                  rule.required().uri({
                    scheme: ["http", "https", "mailto"],
                    allowRelative: true,
                  }),
              }),
              defineField({
                name: "blank",
                title: "Open in new tab",
                type: "boolean",
                initialValue: true,
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({ type: "customImage" }),
    defineArrayMember({
      type: "code",
      options: {
        withFilename: true,
        languageAlternatives: CODE_LANGUAGES,
      },
    }),
    defineArrayMember({ type: "videoEmbed" }),
    defineArrayMember({
      name: "divider",
      title: "Divider",
      type: "object",
      fields: [
        defineField({
          name: "enabled",
          type: "boolean",
          hidden: true,
          initialValue: true,
        }),
      ],
      preview: {
        prepare() {
          return { title: "───" }
        },
      },
    }),
  ],
})
