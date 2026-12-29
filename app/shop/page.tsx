import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import { getAllProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop Collection",
  description:
    "Explore KAVRO performance gym gear in Tunisia. Shop KAVRO MAGLOCK — the magnetic performance towel.",
};

export default function ShopPage() {
  const products = getAllProducts();

  return (
    <SiteChrome>
      <ShopCatalogClient products={products} />
    </SiteChrome>
  );
}

