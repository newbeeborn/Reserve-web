import type { Product, ProductImage, ProductVariant, Collection } from "@/types/product";

type Edge<T> = { node: T };
type Connection<T> = { edges: Edge<T>[] };

function flattenEdges<T>(connection: Connection<T> | null | undefined): T[] {
  if (!connection) return [];
  return connection.edges.map((e) => e.node);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function transformProduct(raw: any): Product {
  const images: ProductImage[] = flattenEdges(raw.images);
  const variants: ProductVariant[] = flattenEdges(raw.variants).map(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (v: any) => ({
      id: v.id,
      title: v.title,
      price: v.price,
      availableForSale: v.availableForSale,
      selectedOptions: v.selectedOptions ?? [],
    })
  );
  const collections = flattenEdges(raw.collections).map(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (c: any) => ({ handle: c.handle, title: c.title })
  );

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description ?? "",
    images,
    variants,
    priceRange: raw.priceRange,
    tags: raw.tags ?? [],
    availableForSale: raw.availableForSale,
    featuredImage: raw.featuredImage ?? images[0] ?? null,
    collections,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function transformCollection(raw: any): Collection {
  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description ?? "",
    image: raw.image ?? null,
  };
}
