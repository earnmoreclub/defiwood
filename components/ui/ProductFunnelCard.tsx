"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
export interface ProductFunnelCardProps {
  productName: string;
  tagline: string;
  benefits: readonly string[];
  price: string;
  checkoutLink: string;
}

export function ProductFunnelCard({ productName, tagline, benefits, price, checkoutLink }: ProductFunnelCardProps) {
  const { t } = useLocale();
  return (
    <aside aria-label={`Recommended product: ${productName}`} className="my-12 grid overflow-hidden border border-stone-200 bg-[#fbfaf6] md:grid-cols-[180px_1fr]">
      <div className="flex min-h-52 items-center justify-center bg-stone-100 p-8" aria-hidden="true">
        <div className="flex h-36 w-24 items-center justify-center rounded-full border border-stone-300 bg-parchment font-serif text-[10px] tracking-[.2em] text-stone-500">AWARENESS<br/>BE</div>
      </div>
      <div className="p-8 md:p-10">
        <p className="mb-3 text-[10px] uppercase tracking-[.22em] text-forest">{t.article.pairing}</p>
        <h2 className="font-serif text-3xl text-stone-900">{productName}</h2>
        <p className="mt-2 text-sm leading-6 text-stone-500">{tagline}</p>
        <ul className="my-6 space-y-2 text-sm text-stone-700">{benefits.map((benefit) => <li key={benefit} className="flex gap-3"><span className="text-forest">—</span>{benefit}</li>)}</ul>
        <div className="flex flex-wrap items-center gap-5"><a href={checkoutLink} className="bg-stone-900 px-6 py-3 text-xs tracking-[.12em] text-white transition hover:bg-forest">{t.article.action}</a><span className="text-sm text-stone-600">{price}</span></div>
      </div>
    </aside>
  );
}