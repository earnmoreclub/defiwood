import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", weight: ["400", "500", "600"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = { title: { default: "A quieter next step — AWARENESS BE", template: "%s — AWARENESS BE" }, description: "Private, evidence-aware mindfulness rituals for the moment you are in. Find a considered next step in under two minutes." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${serif.variable} ${sans.variable} font-sans antialiased`}><LocaleProvider><Navbar />{children}</LocaleProvider></body></html>;
}