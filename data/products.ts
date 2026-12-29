import type { Product, ProductCategory } from "@/types/product";

/**
 * Standard delivery fee in Tunisia (TND).
 * Keep null until final courier pricing is confirmed so the UI displays a transparent placeholder.
 */
export const TUNISIA_DELIVERY_FEE_TND: number | null = null;

/**
 * Product catalog designed to scale cleanly beyond the flagship release.
 * Add future KAVRO accessories here without changing page architectures.
 */
export const PRODUCTS: Product[] = [
  {
    id: "kavro-maglock-burgundy",
    slug: "kavro-maglock",
    name: "KAVRO MAGLOCK",
    subtitle: "The Magnetic Performance Towel.",
    shortDescription:
      "Premium microfiber with strong magnetic rack attachment and integrated essentials pocket.",
    fullDescription:
      "Engineered for convenience, hygiene, and organization during every workout. Attach it magnetically to compatible gym equipment and keep your phone, AirPods, and keys secured in the integrated pocket.",
    category: "towels",
    badge: "FIRST DROP",
    batchLabel: "FIRST BATCH RELEASE",
    priceTnd: null,
    currency: "TND",
    inStock: true,
    maxOrderQty: 10,
    colorName: "Burgundy (#641D35)",
    colorHex: "#641D35",
    releaseOrder: 1,
    images: [
      {
        src: "/images/maglock-studio-hero.png",
        alt: "KAVRO MAGLOCK burgundy magnetic microfiber performance towel studio view",
        label: "Studio view",
      },
      {
        src: "/images/maglock-magnetic-rack.png",
        alt: "KAVRO MAGLOCK towel magnetically attached to a matte black gym squat rack",
        label: "Magnetic rack attachment",
      },
      {
        src: "/images/maglock-pocket-detail.png",
        alt: "Integrated pocket on KAVRO MAGLOCK holding a smartphone and wireless earbuds",
        label: "Integrated pocket",
      },
      {
        src: "/images/maglock-microfiber-macro.png",
        alt: "Close-up macro texture of KAVRO burgundy microfiber fabric",
        label: "Microfiber texture",
      },
      {
        src: "/images/gym-lifestyle-training.png",
        alt: "Athlete training by cable machine with KAVRO MAGLOCK attached to frame",
        label: "In-gym lifestyle",
      },
    ],
    benefits: [
      {
        number: "01",
        id: "magnetic",
        title: "MAGNETIC ATTACHMENT",
        description:
          "Attaches to compatible steel gym frames to stay clean and within reach.",
      },
      {
        number: "02",
        id: "pocket",
        title: "INTEGRATED STORAGE POCKET",
        description:
          "Holds your smartphone, AirPods, keys, and gym access card.",
      },
      {
        number: "03",
        title: "PREMIUM MICROFIBER",
        description:
          "Soft, absorbent, athletic-grade fabric finished in KAVRO Burgundy.",
      },
      {
        number: "04",
        title: "BUILT FOR EVERY REP",
        description:
          "Designed to keep your training space organized from warm-up to cooldown.",
      },
    ],
    details: [
      {
        id: "specs",
        title: "Product Specifications [Placeholder]",
        defaultOpen: true,
        content: [
          "Dimensions: [Placeholder — cm x cm]",
          "Material: Premium Microfiber ([Placeholder — fabric composition])",
          "Colorway: KAVRO Burgundy (#641D35) with Off-White embroidered mark",
        ],
      },
      {
        id: "usage",
        title: "How to Use the Magnetic Attachment",
        content: [
          "Place the magnetic corner against any compatible ferromagnetic steel gym surface (squat racks, cable uprights, weight stacks). Avoid non-magnetic aluminum or painted plastic covers.",
        ],
      },
      {
        id: "care",
        title: "Product Care Information [Placeholder]",
        content: [
          "[Placeholder: Official washing temperature, air-dry guidance, and magnet care instructions will be confirmed on the care label.]",
        ],
      },
      {
        id: "delivery",
        title: "Delivery & Returns in Tunisia",
        content: [
          "Nationwide courier delivery across all 24 governorates in Tunisia. Cash on Delivery supported. Visit our FAQ page for full policy details.",
        ],
      },
    ],
  },
];

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "towels", label: "TOWELS" },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getFlagshipProduct(): Product {
  return PRODUCTS[0];
}

