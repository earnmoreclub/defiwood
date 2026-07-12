export const JOURNAL_ENTRY_QUERY = `*[_type == "article" && slug.current == $slug][0] {
  _id, title, excerpt, publishedAt, body, titleZhHant, excerptZhHant, categoryZhHant, bodyZhHant, "slug": slug.current,
  "category": coalesce(category, "Wellbeing"), "readingTime": coalesce(readingTime, 8)
}`;

export const JOURNAL_SLUGS_QUERY = `*[_type == "article" && defined(slug.current)] { "slug": slug.current }`;