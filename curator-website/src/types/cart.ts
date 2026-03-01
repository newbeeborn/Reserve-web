import type { Money, ProductImage } from "./product";

export interface CartLineProduct {
  id: string;
  title: string;
  handle: string;
  featuredImage: ProductImage | null;
}

export interface CartLineMerchandise {
  id: string;
  title: string;
  product: CartLineProduct;
  price: Money;
}

export interface CartLine {
  id: string;
  quantity: number;
  merchandise: CartLineMerchandise;
}

export interface CartCost {
  subtotalAmount: Money;
  totalAmount: Money;
}

export interface Cart {
  id: string;
  lines: CartLine[];
  totalQuantity: number;
  cost: CartCost;
}
