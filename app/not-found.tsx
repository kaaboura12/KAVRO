import Link from "next/link";
import { SiteChrome } from "@/components/layout/SiteChrome";

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="max-w-3xl mx-auto px-gutter-md lg:px-gutter-xl py-section-lg text-center flex flex-col items-center gap-gutter-lg">
        <span className="font-mono text-label-sm text-on-surface-variant uppercase border border-outline-variant bg-surface-container px-gutter-sm py-gutter-xs rounded-sm">
          ERROR 404
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface uppercase">
          PAGE NOT FOUND
        </h1>
        <p className="font-body text-body-md text-on-surface-variant max-w-md">
          The page you are looking for has moved or does not exist. Return to the storefront or explore KAVRO MAGLOCK.
        </p>
        <div className="flex flex-col sm:flex-row gap-gutter-md pt-gutter-sm">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm font-headline text-label-lg uppercase transition-colors"
          >
            BACK TO HOME
          </Link>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-transparent border border-on-surface hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface px-gutter-xl py-gutter-md rounded-sm font-headline text-label-lg uppercase transition-colors"
          >
            SHOP COLLECTION
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}

