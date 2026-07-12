import type { Metadata } from "next";
import { CartContent } from "@/components/cart/CartContent";

export const metadata: Metadata = { title: "Your Ritual" };

export default async function CartPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const product = (await searchParams).product;
  return <CartContent product={product}/>;
}