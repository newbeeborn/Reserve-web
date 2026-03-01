import type { Product } from "@/types/product";

const CDN = "https://cdn.shopify.com/s/files/1/0854/3584/2904/files";

function shopifyImg(filename: string, alt: string) {
  return {
    url: `${CDN}/${filename}`,
    altText: alt,
    width: 2000,
    height: 2000,
  };
}

function makeVariants(basePrice: string, options: string[], optionName = "Finish") {
  return options.map((opt, i) => ({
    id: `variant-${opt.toLowerCase().replace(/\s+/g, "-")}-${i}`,
    title: opt,
    price: { amount: basePrice, currencyCode: "USD" },
    availableForSale: true,
    selectedOptions: [{ name: optionName, value: opt }],
  }));
}

function makePriceRange(amount: string) {
  return {
    minVariantPrice: { amount, currencyCode: "USD" },
    maxVariantPrice: { amount, currencyCode: "USD" },
  };
}

export const mockProducts: Product[] = [
  // ── CHAIRS ──────────────────────────────────────────────────────────────
  {
    id: "product-1",
    handle: "clerici-lounge-chair",
    title: "Clerici Lounge Chair",
    description:
      "Designed by Mario Bellini for Cassina, the Clerici Lounge Chair is a masterclass in solid wood construction. The open frame and woven rush seat make it as breathable as it is beautiful.",
    images: [shopifyImg("clerici_01.jpg", "Clerici Lounge Chair")],
    variants: makeVariants("1499.00", ["Natural Oak", "Smoked Oak", "Black"]),
    priceRange: makePriceRange("1499.00"),
    tags: ["chairs", "featured"],
    availableForSale: true,
    featuredImage: shopifyImg("clerici_01.jpg", "Clerici Lounge Chair"),
    collections: [{ handle: "chairs", title: "Chairs" }],
  },
  {
    id: "product-2",
    handle: "pko-a-fritz-hansen",
    title: "PKO A Fritz Hansen",
    description:
      "Poul Kjærholm's PKO A is a rare sculptural statement — a shell of cold-pressed plywood balanced on a tripod base. An icon of Danish modernism, now reissued by Fritz Hansen.",
    images: [shopifyImg("pko_a_01.jpg", "PKO A Fritz Hansen")],
    variants: makeVariants("3313.00", ["Natural Veneer", "Black Lacquer"]),
    priceRange: makePriceRange("3313.00"),
    tags: ["chairs", "new"],
    availableForSale: true,
    featuredImage: shopifyImg("pko_a_01.jpg", "PKO A Fritz Hansen"),
    collections: [{ handle: "chairs", title: "Chairs" }, { handle: "new-arrivals", title: "New Arrivals" }],
  },
  {
    id: "product-3",
    handle: "ele-armchair",
    title: "Ele Armchair",
    description:
      "The Ele Armchair by Bentu Design channels brutalist principles through warm materials. Its monolithic silhouette in raw steel and leather is for spaces that command attention.",
    images: [shopifyImg("ele_01.jpg", "Ele Armchair")],
    variants: makeVariants("6400.00", ["Raw Steel / Leather", "Powder Black / Leather"]),
    priceRange: makePriceRange("6400.00"),
    tags: ["chairs", "new", "featured"],
    availableForSale: true,
    featuredImage: shopifyImg("ele_01.jpg", "Ele Armchair"),
    collections: [{ handle: "chairs", title: "Chairs" }, { handle: "new-arrivals", title: "New Arrivals" }],
  },
  {
    id: "product-4",
    handle: "una-chair",
    title: "Una Chair",
    description:
      "Clean proportions, honest materials. The Una Chair by Karimoku Case is crafted in solid Japanese white oak with a fabric seat pad. A chair for life.",
    images: [shopifyImg("una_chair_01.jpg", "Una Chair")],
    variants: makeVariants("2200.00", ["White Oak / Sand", "White Oak / Charcoal"]),
    priceRange: makePriceRange("2200.00"),
    tags: ["chairs"],
    availableForSale: true,
    featuredImage: shopifyImg("una_chair_01.jpg", "Una Chair"),
    collections: [{ handle: "chairs", title: "Chairs" }],
  },
  {
    id: "product-5",
    handle: "arch-lounge-chair",
    title: "Arch Lounge Chair",
    description:
      "A modern interpretation of the classic barrel chair. The Arch wraps its occupant in solid blackened oak, its circular backrest an architectural gesture as much as a comfort detail.",
    images: [shopifyImg("arch_01.jpg", "Arch Lounge Chair")],
    variants: makeVariants("1800.00", ["Black Oak", "Natural Oak"]),
    priceRange: makePriceRange("1800.00"),
    tags: ["chairs", "new"],
    availableForSale: true,
    featuredImage: shopifyImg("arch_01.jpg", "Arch Lounge Chair"),
    collections: [{ handle: "chairs", title: "Chairs" }, { handle: "new-arrivals", title: "New Arrivals" }],
  },
  {
    id: "product-6",
    handle: "bolling-chair",
    title: "Bolling Chair",
    description:
      "Designed by Tove Kindt-Larsen in 1936, the Bolling Chair is an exercise in restrained elegance. Solid beechwood frame, hand-stitched leather seat.",
    images: [shopifyImg("bolling_01.jpg", "Bolling Chair")],
    variants: makeVariants("4500.00", ["Beech / Cognac Leather", "Beech / Black Leather"]),
    priceRange: makePriceRange("4500.00"),
    tags: ["chairs", "sale"],
    availableForSale: true,
    featuredImage: shopifyImg("bolling_01.jpg", "Bolling Chair"),
    collections: [{ handle: "chairs", title: "Chairs" }, { handle: "sale", title: "Sale" }],
  },
  {
    id: "product-7",
    handle: "primo-chair",
    title: "Primo Chair",
    description:
      "The Primo Chair distills the dining chair to its essence: four tapered legs, a sculpted plywood seat, and nothing more. Available in three matte lacquer finishes.",
    images: [shopifyImg("primo_01.jpg", "Primo Chair")],
    variants: makeVariants("1200.00", ["Matte White", "Matte Black", "Matte Sage"]),
    priceRange: makePriceRange("1200.00"),
    tags: ["chairs"],
    availableForSale: true,
    featuredImage: shopifyImg("primo_01.jpg", "Primo Chair"),
    collections: [{ handle: "chairs", title: "Chairs" }],
  },

  // ── TABLES ──────────────────────────────────────────────────────────────
  {
    id: "product-8",
    handle: "bit-coffee-table",
    title: "Bit Coffee Table",
    description:
      "The Bit Coffee Table by Atelier Areti is composed of two asymmetric planes in powder-coated steel. A table that reads differently from every angle.",
    images: [shopifyImg("bit_table_01.jpg", "Bit Coffee Table")],
    variants: makeVariants("990.00", ["Warm White", "Matte Black", "Sand"]),
    priceRange: makePriceRange("990.00"),
    tags: ["tables"],
    availableForSale: true,
    featuredImage: shopifyImg("bit_table_01.jpg", "Bit Coffee Table"),
    collections: [{ handle: "tables", title: "Tables" }],
  },
  {
    id: "product-9",
    handle: "evora-side-table",
    title: "Evora Side Table",
    description:
      "A single pour of cold-cast concrete forms the Evora Side Table. Its quiet weight and matte surface make it the perfect complement to softer furnishings.",
    images: [shopifyImg("evora_side_table_01.jpg", "Evora Side Table")],
    variants: makeVariants("750.00", ["Light Concrete", "Dark Concrete"]),
    priceRange: makePriceRange("750.00"),
    tags: ["tables", "sale"],
    availableForSale: true,
    featuredImage: shopifyImg("evora_side_table_01.jpg", "Evora Side Table"),
    collections: [{ handle: "tables", title: "Tables" }, { handle: "sale", title: "Sale" }],
  },
  {
    id: "product-10",
    handle: "m001-side-table",
    title: "M001 Side Table",
    description:
      "Part of the M-Series by Norm Architects, the M001 is a cylindrical side table in solid marble. Understated in form, monumental in presence.",
    images: [shopifyImg("m001_01.jpg", "M001 Side Table")],
    variants: makeVariants("2800.00", ["White Marble", "Green Marble"]),
    priceRange: makePriceRange("2800.00"),
    tags: ["tables", "new"],
    availableForSale: true,
    featuredImage: shopifyImg("m001_01.jpg", "M001 Side Table"),
    collections: [{ handle: "tables", title: "Tables" }, { handle: "new-arrivals", title: "New Arrivals" }],
  },
  {
    id: "product-11",
    handle: "m002-dining-table",
    title: "M002 Dining Table",
    description:
      "The M002 is a minimal dining table in solid oak with a subtly refined edge profile. Seats six comfortably; built for decades of use.",
    images: [shopifyImg("m002_01.jpg", "M002 Dining Table")],
    variants: makeVariants("1650.00", ["Natural Oak", "Smoked Oak"]),
    priceRange: makePriceRange("1650.00"),
    tags: ["tables"],
    availableForSale: true,
    featuredImage: shopifyImg("m002_01.jpg", "M002 Dining Table"),
    collections: [{ handle: "tables", title: "Tables" }],
  },
  {
    id: "product-12",
    handle: "cugino-side-table",
    title: "Cugino Side Table",
    description:
      "Achille Castiglioni's Cugino is a folded square of steel that doubles as a seat. Powder-coated in a range of muted tones, it is as versatile as it is iconic.",
    images: [shopifyImg("cugino_01.jpg", "Cugino Side Table")],
    variants: makeVariants("580.00", ["Rust", "Ivory", "Olive"]),
    priceRange: makePriceRange("580.00"),
    tags: ["tables"],
    availableForSale: true,
    featuredImage: shopifyImg("cugino_01.jpg", "Cugino Side Table"),
    collections: [{ handle: "tables", title: "Tables" }],
  },

  // ── LAMPS ───────────────────────────────────────────────────────────────
  {
    id: "product-13",
    handle: "bellhop-floor-lamp",
    title: "Bellhop Floor Lamp",
    description:
      "The Bellhop by Established & Sons is a battery-powered floor lamp in spun aluminum. Completely cordless, it goes anywhere — indoors or out.",
    images: [shopifyImg("bellhop_01.jpg", "Bellhop Floor Lamp")],
    variants: makeVariants("1190.00", ["Off-White", "Terracotta", "Deep Green"]),
    priceRange: makePriceRange("1190.00"),
    tags: ["lamps", "new"],
    availableForSale: true,
    featuredImage: shopifyImg("bellhop_01.jpg", "Bellhop Floor Lamp"),
    collections: [{ handle: "lamps", title: "Lamps" }, { handle: "new-arrivals", title: "New Arrivals" }],
  },
  {
    id: "product-14",
    handle: "taccia-table-lamp",
    title: "Taccia Table Lamp",
    description:
      "Achille and Pier Giacomo Castiglioni designed the Taccia in 1962 for Flos. The glass diffuser reflects light upward while casting a warm ambient glow.",
    images: [shopifyImg("taccia_01.jpg", "Taccia Table Lamp")],
    variants: makeVariants("895.00", ["Chrome / White Glass", "Black / White Glass"]),
    priceRange: makePriceRange("895.00"),
    tags: ["lamps", "sale"],
    availableForSale: true,
    featuredImage: shopifyImg("taccia_01.jpg", "Taccia Table Lamp"),
    collections: [{ handle: "lamps", title: "Lamps" }, { handle: "sale", title: "Sale" }],
  },
  {
    id: "product-15",
    handle: "discus-pendant",
    title: "Discus Pendant",
    description:
      "A spun aluminum disc on a cloth-covered cable. The Discus Pendant focuses direct downlight with minimal shadow — ideal over a dining table or kitchen island.",
    images: [shopifyImg("discus_01.jpg", "Discus Pendant")],
    variants: makeVariants("645.00", ["Raw Aluminum", "Matte Black", "Bone White"]),
    priceRange: makePriceRange("645.00"),
    tags: ["lamps"],
    availableForSale: true,
    featuredImage: shopifyImg("discus_01.jpg", "Discus Pendant"),
    collections: [{ handle: "lamps", title: "Lamps" }],
  },
  {
    id: "product-16",
    handle: "t-floor-lamp",
    title: "T Floor Lamp",
    description:
      "The T Floor Lamp by Massimo Vignelli is pure geometry: a vertical pole, a horizontal arm, a single bulb. In production since 1972.",
    images: [shopifyImg("t_lamp_01.jpg", "T Floor Lamp")],
    variants: makeVariants("730.00", ["Chrome", "Matte Black"]),
    priceRange: makePriceRange("730.00"),
    tags: ["lamps"],
    availableForSale: true,
    featuredImage: shopifyImg("t_lamp_01.jpg", "T Floor Lamp"),
    collections: [{ handle: "lamps", title: "Lamps" }],
  },
  {
    id: "product-17",
    handle: "profana-lamp",
    title: "Profana Lamp",
    description:
      "Designed by Sigurdur Gustafsson, the Profana challenges what a lamp should look like. Its angular iron body holds a single exposed bulb with quiet authority.",
    images: [shopifyImg("profana_01.jpg", "Profana Lamp")],
    variants: makeVariants("1420.00", ["Blackened Iron", "Oxidised Brass"]),
    priceRange: makePriceRange("1420.00"),
    tags: ["lamps", "new"],
    availableForSale: true,
    featuredImage: shopifyImg("profana_01.jpg", "Profana Lamp"),
    collections: [{ handle: "lamps", title: "Lamps" }, { handle: "new-arrivals", title: "New Arrivals" }],
  },
  {
    id: "product-18",
    handle: "desk-lamp",
    title: "Desk Lamp",
    description:
      "A direct descendant of the classic Anglepoise. This desk lamp features a machined aluminum arm and a precision-balanced spring mechanism.",
    images: [shopifyImg("desklamp_01.jpg", "Desk Lamp")],
    variants: makeVariants("485.00", ["Satin Nickel", "Matte Black", "Warm White"]),
    priceRange: makePriceRange("485.00"),
    tags: ["lamps"],
    availableForSale: true,
    featuredImage: shopifyImg("desklamp_01.jpg", "Desk Lamp"),
    collections: [{ handle: "lamps", title: "Lamps" }],
  },

  // ── SHELVING ─────────────────────────────────────────────────────────────
  {
    id: "product-19",
    handle: "section-shelving",
    title: "Section Shelving",
    description:
      "The Section system by String Furniture is the original modular shelf — designed in 1949, still in production. Steel frame, solid wood shelves, no tools required.",
    images: [shopifyImg("section_01.jpg", "Section Shelving")],
    variants: makeVariants("2100.00", ["White / Oak", "Black / Walnut", "Grey / Ash"]),
    priceRange: makePriceRange("2100.00"),
    tags: ["shelving", "sale"],
    availableForSale: true,
    featuredImage: shopifyImg("section_01.jpg", "Section Shelving"),
    collections: [{ handle: "shelving", title: "Shelving" }, { handle: "sale", title: "Sale" }],
  },
];

export function getMockProducts(options?: { collection?: string; limit?: number; query?: string }): Product[] {
  let products = [...mockProducts];

  if (options?.collection) {
    products = products.filter((p) => p.collections.some((c) => c.handle === options.collection));
  }

  if (options?.query) {
    const q = options.query.toLowerCase();
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (options?.limit) {
    products = products.slice(0, options.limit);
  }

  return products;
}

export function getMockProduct(handle: string): Product | null {
  return mockProducts.find((p) => p.handle === handle) ?? null;
}
