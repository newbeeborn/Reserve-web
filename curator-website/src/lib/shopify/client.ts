import type { Product, Collection } from "@/types/product";
import { getMockProducts, getMockProduct } from "@/lib/data/mock-products";
import { transformProduct, transformCollection } from "./transforms";
import { GET_PRODUCTS, GET_PRODUCT_BY_HANDLE, GET_COLLECTIONS, SEARCH_PRODUCTS } from "./queries";

const STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const ACCESS_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const API_VERSION = process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION ?? "2025-07";

const isShopifyEnabled = Boolean(STORE_DOMAIN && ACCESS_TOKEN);

async function shopifyFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  if (!STORE_DOMAIN || !ACCESS_TOKEN) {
    throw new Error("Shopify credentials not configured");
  }

  const url = `https://${STORE_DOMAIN}/api/${API_VERSION}/graphql.json`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": ACCESS_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Shopify API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  if (json.errors) {
    throw new Error(`Shopify GraphQL error: ${json.errors[0]?.message}`);
  }

  return json.data as T;
}

// ─── Public API ──────────────────────────────────────────────────────────────

export async function getProducts(options?: {
  collection?: string;
  limit?: number;
  query?: string;
}): Promise<Product[]> {
  if (!isShopifyEnabled) {
    return getMockProducts(options);
  }

  const limit = options?.limit ?? 24;
  const queryStr = options?.collection ? `collection:${options.collection}` : (options?.query ?? "");

  const data = await shopifyFetch<{ products: { edges: { node: unknown }[] } }>(GET_PRODUCTS, {
    first: limit,
    query: queryStr || undefined,
  });

  return data.products.edges.map((e) => transformProduct(e.node));
}

export async function getProduct(handle: string): Promise<Product | null> {
  if (!isShopifyEnabled) {
    return getMockProduct(handle);
  }

  const data = await shopifyFetch<{ productByHandle: unknown | null }>(GET_PRODUCT_BY_HANDLE, { handle });

  if (!data.productByHandle) return null;
  return transformProduct(data.productByHandle);
}

export async function searchProducts(query: string, limit = 12): Promise<Product[]> {
  if (!isShopifyEnabled) {
    return getMockProducts({ query });
  }

  const data = await shopifyFetch<{ search: { edges: { node: unknown }[] } }>(SEARCH_PRODUCTS, {
    query,
    first: limit,
  });

  return data.search.edges.map((e) => transformProduct(e.node));
}

export async function getCollections(limit = 10): Promise<Collection[]> {
  if (!isShopifyEnabled) {
    // Return mock collections derived from product data
    const products = getMockProducts();
    const collectionsMap = new Map<string, { handle: string; title: string }>();
    for (const p of products) {
      for (const c of p.collections) {
        if (!collectionsMap.has(c.handle)) {
          collectionsMap.set(c.handle, c);
        }
      }
    }
    return Array.from(collectionsMap.values())
      .slice(0, limit)
      .map((c, i) => ({
        id: `collection-${i}`,
        handle: c.handle,
        title: c.title,
        description: "",
        image: null,
      }));
  }

  const data = await shopifyFetch<{ collections: { edges: { node: unknown }[] } }>(GET_COLLECTIONS, {
    first: limit,
  });

  return data.collections.edges.map((e) => transformCollection(e.node));
}
