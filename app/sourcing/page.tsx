import type { Metadata } from "next";

export const metadata: Metadata = { title: "Our Sourcing", description: "The principles behind every AWARENESS BE recommendation." };

const principles = [
  ["01", "Traceable origins", "We prioritize partners who can explain where ingredients begin, how they are processed, and why each form was selected."],
  ["02", "Evidence before novelty", "A trending ingredient is not enough. We look for credible research, meaningful amounts, and honest limits on what is known."],
  ["03", "A complete label", "Clear quantities, relevant testing, and no proprietary blends. You should understand what you are choosing."],
  ["04", "Editorial independence", "Commercial relationships never guarantee inclusion. Products must first meet our review principles and reader relevance."]
] as const;

export default function SourcingPage() {
  return <main><section className="bg-forest px-6 py-24 text-parchment sm:py-36"><div className="mx-auto max-w-7xl"><p className="text-xs uppercase tracking-[.3em] text-[#c6d0bd]">Our standard</p><h1 className="mt-7 max-w-4xl font-serif text-5xl leading-[1.02] sm:text-7xl">Nothing included without a reason.</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-[#d5dbcf]">Our recommendations begin with a simple question: does this product make a thoughtful wellness practice clearer, safer, or easier to sustain?</p></div></section><section className="mx-auto grid max-w-7xl gap-x-16 px-6 py-20 md:grid-cols-2 sm:py-28">{principles.map(([number, title, copy]) => <article key={number} className="border-t border-stone-300 py-9"><span className="text-xs tracking-[.2em] text-clay">{number}</span><h2 className="mt-5 font-serif text-4xl">{title}</h2><p className="mt-5 max-w-lg leading-8 text-stone-600">{copy}</p></article>)}</section><section className="bg-[#e9e2d7] px-6 py-20"><div className="mx-auto max-w-4xl text-center"><p className="text-xs uppercase tracking-[.25em] text-forest">Transparency note</p><h2 className="mt-5 font-serif text-4xl sm:text-5xl">Commerce supports the journal. Trust guides the commerce.</h2><p className="mx-auto mt-6 max-w-2xl leading-8 text-stone-600">When you purchase through selected links, AWARENESS BE may earn a commission without changing your price. Sponsored placements are identified clearly and do not override our editorial standards.</p></div></section></main>;
}