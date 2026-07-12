"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";

const products = [
  { name: { en: "Clarity Adaptogen", zh: "清晰適應原配方" }, eyebrow: { en: "Cognitive ritual", zh: "專注儀式" }, description: { en: "A considered blend for steady attention, composed energy, and demanding days.", zh: "精心調配，為忙碌日常提供穩定專注力與從容活力。" }, price: "$48", tone: "bg-[#dfe5db]", id: "clarity" },
  { name: { en: "Mineral Restore", zh: "礦物修復配方" }, eyebrow: { en: "Evening ritual", zh: "晚間儀式" }, description: { en: "Essential minerals selected to complement rest, recovery, and the rhythm of sleep.", zh: "精選必需礦物質，配合休息、恢復與自然睡眠節奏。" }, price: "$38", tone: "bg-[#e8dfd3]", id: "restore" },
  { name: { en: "Daily Foundations", zh: "每日基礎配方" }, eyebrow: { en: "Everyday ritual", zh: "每日儀式" }, description: { en: "A concise nutritional foundation designed around transparency and consistency.", zh: "以透明與持續為核心，打造簡潔可靠的每日營養基礎。" }, price: "$54", tone: "bg-[#d9d5c8]", id: "foundations" }
] as const;

export default function ShopPage() {
  const { locale, t } = useLocale();
  const language = locale === "zh-Hant" ? "zh" : "en";
  return <main className="mx-auto max-w-7xl px-6 py-20 sm:py-28"><header className="max-w-3xl"><p className="text-xs uppercase tracking-[.28em] text-forest">{t.shop.eyebrow}</p><h1 className="mt-6 font-serif text-5xl leading-none sm:text-7xl">{t.shop.title}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-stone-600">{t.shop.copy}</p></header><div className="mt-16 grid gap-8 md:grid-cols-3">{products.map((product) => <article id={product.id} key={product.id} className="group"><div className={`flex aspect-[4/5] items-center justify-center ${product.tone}`}><div className="flex h-52 w-32 items-center justify-center rounded-t-[4rem] border border-stone-700/20 bg-[#f7f4ec] shadow-xl transition duration-500 group-hover:-translate-y-2"><span className="max-w-24 text-center font-serif text-xl leading-tight text-stone-800">AWARENESS<br/>BE</span></div></div><p className="mt-6 text-[10px] uppercase tracking-[.24em] text-forest">{product.eyebrow[language]}</p><div className="mt-3 flex items-start justify-between gap-4"><h2 className="font-serif text-3xl">{product.name[language]}</h2><span className="text-sm text-stone-600">{product.price}</span></div><p className="mt-4 text-sm leading-7 text-stone-600">{product.description[language]}</p><Link href={`/cart?product=${encodeURIComponent(product.name[language])}`} className="mt-6 inline-block border-b border-stone-900 pb-1 text-xs uppercase tracking-[.16em]">{t.shop.view} →</Link></article>)}</div><p className="mt-16 border-t border-stone-200 pt-8 text-xs leading-6 text-stone-500">{t.shop.disclosure}</p></main>;
}