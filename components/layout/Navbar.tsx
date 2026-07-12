"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";

export function Navbar() {
  const { locale, setLocale, t } = useLocale();
  const links = [[t.nav.rituals, "/#check-in"], [t.nav.journal, "/journal"], [t.nav.standard, "/sourcing"]] as const;
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-parchment/90 backdrop-blur-xl">
      <nav aria-label="Primary navigation" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-serif text-xl tracking-[0.18em] text-stone-900"><span className="brand-mark" aria-hidden="true"/><span>AWARENESS BE <span className="ml-1 align-top font-sans text-[7px] tracking-[.1em] text-stone-400">2026</span></span></Link>
        <div className="hidden items-center gap-10 md:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="text-xs tracking-[0.14em] text-stone-600 transition hover:text-forest">{label}</Link>)}
        </div>
        <div className="flex items-center gap-3"><button type="button" onClick={() => setLocale(locale === "en" ? "zh-Hant" : "en")} className="border border-stone-300 px-3 py-2 text-[10px] font-semibold tracking-[.12em] text-stone-700 transition hover:border-forest hover:text-forest" aria-label={locale === "en" ? "切換至繁體中文" : "Switch to English"}>{locale === "en" ? "繁中" : "EN"}</button><Link href="/#check-in" aria-label={t.nav.beginLabel} className="hidden bg-forest px-4 py-3 text-[10px] uppercase tracking-[.14em] text-parchment sm:block">{t.nav.begin}</Link><Link href="/cart" aria-label={t.nav.cart} className="relative hidden p-2 text-stone-800">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-clay"><span className="sr-only">{t.nav.hasItems}</span></span>
        </Link></div>
      </nav>
    </header>
  );
}