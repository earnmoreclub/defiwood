import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PortableTextBlock } from "@portabletext/react";
import { sanityClient } from "@/sanity/lib/client";
import { JOURNAL_ENTRY_QUERY, JOURNAL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { ArticleContent } from "@/components/journal/ArticleContent";

export const revalidate = 3600;
export const dynamicParams = true;

interface Article { _id: string; title: string; excerpt: string; publishedAt: string; category: string; readingTime: number; body: PortableTextBlock[]; titleZhHant?: string; excerptZhHant?: string; categoryZhHant?: string; bodyZhHant?: PortableTextBlock[] }
type PageProps = { params: Promise<{ slug: string }> };

async function getArticle(slug: string): Promise<Article | null> {
  if (!sanityClient) return null;
  try { return await sanityClient.fetch(JOURNAL_ENTRY_QUERY, { slug }, { next: { revalidate: 3600 } }); }
  catch (error) { console.warn("Sanity article fetch failed.", error); return null; }
}
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  if (!sanityClient) return [];
  try { return await sanityClient.fetch(JOURNAL_SLUGS_QUERY); }
  catch (error) { console.warn("Sanity was unavailable during static generation; journal entries will render on demand.", error); return []; }
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> { const article = await getArticle((await params).slug); return article ? { title: article.title, description: article.excerpt } : {}; }

export default async function JournalArticle({ params }: PageProps) {
  const article = await getArticle((await params).slug); if (!article) notFound();
  return <ArticleContent article={article as Article}/>;
}