"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";

export default function JournalPage() {
  const { t } = useLocale();
  return <main className="mx-auto max-w-7xl px-6 py-24"><p className="text-xs uppercase tracking-[.28em] text-forest">{t.journal.eyebrow}</p><h1 className="mt-6 max-w-3xl font-serif text-6xl leading-none">{t.journal.title}</h1><p className="mt-8 max-w-xl text-lg leading-8 text-stone-600">{t.journal.copy}</p></main>;
}