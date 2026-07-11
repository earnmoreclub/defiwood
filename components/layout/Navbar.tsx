import Link from "next/link";

const links = [
  ["The Journal", "/journal"], ["Our Sourcing", "/sourcing"], ["Shop Formulation", "/shop"]
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-parchment/90 backdrop-blur-xl">
      <nav aria-label="Primary navigation" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="font-serif text-xl tracking-[0.22em] text-stone-900">AWARENESS BE</Link>
        <div className="hidden items-center gap-10 md:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="text-xs tracking-[0.14em] text-stone-600 transition hover:text-forest">{label}</Link>)}
        </div>
        <Link href="/cart" aria-label="Shopping cart" className="relative p-2 text-stone-800">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.4L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-clay"><span className="sr-only">Cart has items</span></span>
        </Link>
      </nav>
    </header>
  );
}