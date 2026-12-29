import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import { MobileStickyPurchaseBar } from "@/components/product/MobileStickyPurchaseBar";
import { AccordionItem } from "@/components/ui/Accordion";
import { getAllProducts, getProductBySlug } from "@/data/products";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.fullDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <SiteChrome>
      <div className="pb-20 md:pb-0">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl pt-gutter-lg">
          <nav
            className="flex flex-wrap items-center gap-gutter-xs font-mono text-label-sm text-on-surface-variant uppercase"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-on-surface">
              HOME
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-on-surface">
              SHOP
            </Link>
            <span>/</span>
            <span className="text-on-surface">{product.name}</span>
          </nav>
        </div>

        {/* Product Hero: Gallery + Purchase Panel */}
        <section className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <ProductGallery images={product.images} />
          <ProductPurchasePanel product={product} />
        </section>

        {/* 4 Key Benefits Grid */}
        <section
          id="magnetic"
          className="py-section-sm bg-surface-container-low border-y border-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {product.benefits.map((benefit) => (
              <div
                key={benefit.number}
                id={benefit.id}
                className="bg-surface border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <span className="self-start font-mono text-label-sm bg-primary text-on-primary px-gutter-sm py-gutter-xs rounded-sm uppercase">
                  {benefit.number}
                </span>
                <h2 className="font-headline text-title-md text-on-surface uppercase mt-gutter-xs">
                  {benefit.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Specifications, Care & FAQ Accordions */}
        <section className="py-section-sm lg:py-section-lg bg-surface">
          <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">
              PRODUCT DETAILS &amp; CARE
            </h2>

            <div className="border-t border-outline-variant">
              {product.details.map((section) => (
                <AccordionItem
                  key={section.id}
                  title={section.title}
                  defaultOpen={section.defaultOpen}
                >
                  <div className="flex flex-col gap-gutter-xs">
                    {section.content.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </AccordionItem>
              ))}
            </div>

            <p className="font-body text-body-sm text-on-surface-variant">
              Have more questions? Visit our{" "}
              <Link
                href="/faq"
                className="underline text-on-surface hover:text-on-surface-variant"
              >
                FAQ &amp; Support page
              </Link>
              .
            </p>
          </div>
        </section>
      </div>

      <MobileStickyPurchaseBar product={product} />
    </SiteChrome>
  );
}

