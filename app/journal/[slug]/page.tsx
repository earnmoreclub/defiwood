import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { sanityClient } from "@/sanity/lib/client";
import { JOURNAL_ENTRY_QUERY, JOURNAL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { ProductFunnelCard } from "@/components/ui/ProductFunnelCard";

export const revalidate = 3600;
export const dynamicParams = true;

interface Article { _id: string; title: string; excerpt: string; publishedAt: string; category: string; readingTime: number; body: PortableTextBlock[] }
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

const product = { productName: "Boost Focus Fuel", tagline: "A composed daily ritual for sustained attention without the noise.", benefits: ["Adaptogenic support for cognitive resilience", "Measured natural energy without artificial stimulants", "Transparent, clinically considered formulation"], price: "$48 · 30 servings", checkoutLink: "/shop/boost-focus-fuel" } as const;

function StudioFooter() { return <section className="mt-20 border-y border-stone-200 py-12"><p className="text-[10px] uppercase tracking-[.25em] text-clay">Our signature</p><h2 className="mt-4 font-serif text-4xl">From the Laboratories of AWARENESS BE</h2><p className="mt-5 leading-8 text-stone-600">We formulate with organically sourced ingredients, clinically considered dosing, and full-label transparency. Every inclusion earns its place; everything else is left out.</p><a href="/shop?welcome=BE10" className="mt-7 inline-block border-b border-stone-900 pb-1 text-xs tracking-[.14em]">Receive 10% from your first ritual →</a></section>; }

export default async function JournalArticle({ params }: PageProps) {
  const article = await getArticle((await params).slug); if (!article) notFound();
  const resolvedArticle = article as Article;
  const first = resolvedArticle.body.slice(0, 2), rest = resolvedArticle.body.slice(2);
  return <main className="px-6 pb-24"><header className="mx-auto max-w-4xl pb-16 pt-24 text-center"><p className="text-[10px] uppercase tracking-[.28em] text-forest">{resolvedArticle.category} · {resolvedArticle.readingTime} minute read</p><h1 className="mt-7 font-serif text-5xl leading-[1.02] text-stone-900 sm:text-7xl">{resolvedArticle.title}</h1><p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-stone-600">{resolvedArticle.excerpt}</p><time className="mt-7 block text-xs text-stone-400">{new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(new Date(resolvedArticle.publishedAt))}</time></header><div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_15rem]"><article className="article-copy mx-auto w-full max-w-2xl"><PortableText value={first}/><ProductFunnelCard {...product}/><PortableText value={rest}/><StudioFooter/></article><aside className="hidden lg:block"><div className="sticky top-32 border border-stone-200 bg-[#fbfaf6] p-7"><p className="text-[10px] uppercase tracking-[.2em] text-forest">A considered ritual</p><h2 className="mt-4 font-serif text-2xl">The Clarity Protocol</h2><p className="mt-3 text-sm leading-6 text-stone-500">Seven evidence-led practices for calmer, more productive days.</p><a href="/guides/clarity" className="mt-6 block bg-stone-900 px-4 py-3 text-center text-[10px] tracking-[.14em] text-white">Discover the guide</a></div></aside></div></main>;
}