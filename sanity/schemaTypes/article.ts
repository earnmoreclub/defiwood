import { defineField, defineType } from "sanity";
export const articleType = defineType({ name: "article", title: "Article", type: "document", fields: [
  defineField({ name: "title", type: "string", validation: r => r.required() }),
  defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: r => r.required() }),
  defineField({ name: "excerpt", type: "text", rows: 3, validation: r => r.required() }),
  defineField({ name: "category", type: "string" }), defineField({ name: "readingTime", type: "number" }),
  defineField({ name: "publishedAt", type: "datetime", validation: r => r.required() }),
  defineField({ name: "sources", type: "array", of: [{ type: "object", name: "trendSource", fields: [{ name: "source", type: "string" }, { name: "title", type: "string" }] }] }),
  defineField({ name: "body", type: "array", of: [{ type: "block" }], validation: r => r.required() }),
  defineField({ name: "titleZhHant", title: "Title (Traditional Chinese)", type: "string" }),
  defineField({ name: "excerptZhHant", title: "Excerpt (Traditional Chinese)", type: "text", rows: 3 }),
  defineField({ name: "categoryZhHant", title: "Category (Traditional Chinese)", type: "string" }),
  defineField({ name: "bodyZhHant", title: "Body (Traditional Chinese)", type: "array", of: [{ type: "block" }] })
] });