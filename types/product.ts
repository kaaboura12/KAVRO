export type ProductCategory = "all" | "towels";

export interface ProductImage {
  src: string;
  alt: string;
  label: string;
}

export interface ProductBenefit {
  number: string;
  id?: string;
  title: string;
  description: string;
}

export interface ProductAccordionSection {
  id: string;
  title: string;
  content: string[];
  defaultOpen?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<ProductCategory, "all">;
  badge: string;
  batchLabel: string;
  /** Launch price in TND. Keep null until final commercial pricing is confirmed. */
  priceTnd: number | null;
  currency: "TND";
  inStock: boolean;
  /** Optional known inventory limit. Keep null when not publicly disclosed. */
  maxOrderQty: number;
  colorName: string;
  colorHex: string;
  images: ProductImage[];
  benefits: ProductBenefit[];
  details: ProductAccordionSection[];
  releaseOrder: number;
}

