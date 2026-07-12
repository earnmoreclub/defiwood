"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";

const principles = [
  ["01", "Traceable origins", "可追溯的來源", "We prioritize partners who can explain where ingredients begin, how they are processed, and why each form was selected.", "我們優先選擇能清楚說明成分來源、加工方式，以及選用特定形式原因的合作夥伴。"],
  ["02", "Evidence before novelty", "實證先於新奇", "A trending ingredient is not enough. We look for credible research, meaningful amounts, and honest limits on what is known.", "熱門成分並不足夠；我們重視可信研究、有效份量，以及對現有知識限制的誠實說明。"],
  ["03", "A complete label", "完整透明標示", "Clear quantities, relevant testing, and no proprietary blends. You should understand what you are choosing.", "清楚標示份量與相關檢測，不使用不透明的專有混合配方，讓您理解自己的選擇。"],
  ["04", "Editorial independence", "編輯獨立性", "Commercial relationships never guarantee inclusion. Products must first meet our review principles and reader relevance.", "商業合作不保證產品獲選；產品必須先符合我們的評選原則與讀者需求。"]
] as const;

export default function SourcingPage() {
  const { locale, t } = useLocale(); const chinese = locale === "zh-Hant";
  return <main><section className="bg-forest px-6 py-24 text-parchment sm:py-36"><div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[.3em] text-[#c6d0bd]">{t.sourcing.eyebrow}</p><h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.02] sm:text-7xl">{t.sourcing.title}</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-[#d5dbcf]">{t.sourcing.copy}</p></div></section><section className="mx-auto grid max-w-7xl gap-x-16 px-6 py-20 md:grid-cols-2 sm:py-28">{principles.map(([number, titleEn, titleZh, copyEn, copyZh]) => <article key={number} className="border-t border-stone-300 py-9"><span className="text-xs tracking-[.2em] text-clay">{number}</span><h2 className="mt-5 font-serif text-4xl">{chinese ? titleZh : titleEn}</h2><p className="mt-5 max-w-lg leading-8 text-stone-600">{chinese ? copyZh : copyEn}</p></article>)}</section><section className="bg-[#e9e2d7] px-6 py-20"><div className="mx-auto max-w-4xl text-center"><p className="text-xs uppercase tracking-[.25em] text-forest">{t.sourcing.note}</p><h2 className="mt-5 font-serif text-4xl sm:text-5xl">{t.sourcing.commerce}</h2><p className="mx-auto mt-6 max-w-2xl leading-8 text-stone-600">{t.sourcing.disclosure}</p></div></section></main>;
}