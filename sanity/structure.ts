import type { StructureBuilder, StructureResolver } from "sanity/structure"

import { SINGLETON_TYPES } from "./schemas/singletons"

const singletonItem = (S: StructureBuilder, type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type))

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      singletonItem(S, "profile", "Profile"),
      singletonItem(S, "siteSettings", "Site settings"),
      singletonItem(S, "navigation", "Navigation"),
      singletonItem(S, "socialLinks", "Social links"),
      singletonItem(S, "resume", "Résumé"),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("post").title("Blog posts"),
      S.documentTypeListItem("experience").title("Experience"),
      S.divider(),
      S.documentTypeListItem("skill").title("Skills"),
      S.documentTypeListItem("technology").title("Technologies"),
      S.documentTypeListItem("category").title("Categories"),
      S.divider(),
      S.documentTypeListItem("education").title("Education"),
      S.documentTypeListItem("certification").title("Certifications"),
      S.documentTypeListItem("achievement").title("Achievements"),
      S.documentTypeListItem("testimonial").title("Testimonials"),
      // Anything not explicitly placed above (future types) still shows up.
      ...S.documentTypeListItems().filter((item) => {
        const id = item.getId()
        return (
          !!id &&
          !SINGLETON_TYPES.has(id) &&
          ![
            "project",
            "post",
            "experience",
            "skill",
            "technology",
            "category",
            "education",
            "certification",
            "achievement",
            "testimonial",
          ].includes(id)
        )
      }),
    ])
