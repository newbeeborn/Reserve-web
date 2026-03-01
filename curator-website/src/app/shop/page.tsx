import type { Metadata } from "next";
import { getProducts } from "@/lib/shopify/client";
import { CategoryHeader } from "@/components/product/CategoryHeader";
import { HomeProductGrid } from "@/components/home/HomeProductGrid";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse our full collection of thoughtfully curated pieces.",
};

export default async function ShopPage() {
  const products = await getProducts();

  return (
    <>
      <CategoryHeader active="all" count={products.length} />
      <HomeProductGrid products={products} />
    </>
  );
}
