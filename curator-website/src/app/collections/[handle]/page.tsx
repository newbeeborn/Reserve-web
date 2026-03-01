import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProducts, getCollections } from "@/lib/shopify/client";
import { CategoryHeader } from "@/components/product/CategoryHeader";
import { HomeProductGrid } from "@/components/home/HomeProductGrid";

interface PageProps {
  params: Promise<{ handle: string }>;
}

function formatCollectionTitle(handle: string): string {
  return handle
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const title = formatCollectionTitle(handle);
  return {
    title,
    description: `Shop our ${title} collection.`,
  };
}

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((c) => ({ handle: c.handle }));
}

export default async function CollectionPage({ params }: PageProps) {
  const { handle } = await params;
  const products = await getProducts({ collection: handle });

  if (products.length === 0) {
    const collections = await getCollections();
    const exists = collections.some((c) => c.handle === handle);
    if (!exists) notFound();
  }

  return (
    <>
      <CategoryHeader active={handle} count={products.length} />
      <HomeProductGrid products={products} />
    </>
  );
}
