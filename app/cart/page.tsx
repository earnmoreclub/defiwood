import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Your Ritual" };

export default async function CartPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const product = (await searchParams).product;
  return <main className="mx-auto min-h-[70vh] max-w-5xl px-6 py-24"><p className="text-xs uppercase tracking-[.28em] text-forest">Your ritual</p><h1 className="mt-6 font-serif text-5xl sm:text-6xl">{product ? "A thoughtful choice." : "Your selection is quiet."}</h1><div className="mt-12 border-y border-stone-200 py-10">{product ? <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><div><p className="text-xs uppercase tracking-[.18em] text-clay">Selected formulation</p><h2 className="mt-3 font-serif text-3xl">{product}</h2><p className="mt-3 text-sm text-stone-500">Checkout links are connected when your affiliate partner is configured.</p></div><button disabled className="cursor-not-allowed bg-stone-300 px-7 py-4 text-xs uppercase tracking-[.15em] text-stone-600">Checkout coming soon</button></div> : <p className="leading-8 text-stone-600">Explore the collection to begin building a considered daily practice.</p>}</div><Link href="/shop" className="mt-9 inline-block border-b border-stone-900 pb-1 text-xs uppercase tracking-[.16em]">← Return to formulations</Link></main>;
}