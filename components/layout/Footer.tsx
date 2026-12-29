"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { KavroLogo } from "./KavroLogo";
import { useI18n } from "@/providers/I18nProvider";

export function Footer() {
  const { dict } = useI18n();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-surface border-t border-outline-variant pt-section-sm pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-section-sm border-b border-outline-variant">
        {/* Brand Column */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-md">
          <KavroLogo />
          <p className="font-mono text-label-sm text-on-surface-variant uppercase tracking-wider">
            {dict.footer.tagline}
          </p>
          <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
            {dict.footer.description}
          </p>
        </div>

        {/* Navigation Column */}
        <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-on-surface uppercase mb-gutter-xs">
            {dict.footer.navigation}
          </h3>
          <Link
            href="/"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.nav.home}
          </Link>
          <Link
            href="/shop"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.nav.shop}
          </Link>
          <Link
            href="/products/kavro-maglock"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.nav.maglock}
          </Link>
          <Link
            href="/about"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.nav.ourStory}
          </Link>
        </div>

        {/* Support Column */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md text-on-surface uppercase mb-gutter-xs">
            {dict.footer.support}
          </h3>
          <Link
            href="/faq#delivery"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.footer.deliveryInfo}
          </Link>
          <Link
            href="/faq#returns"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.footer.returnsPolicy}
          </Link>
          <Link
            href="/faq"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.nav.faq}
          </Link>
          <Link
            href="/contact"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.footer.contactSupport}
          </Link>
          <Link
            href="/faq#payment"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors"
          >
            {dict.footer.privacyTerms}
          </Link>
        </div>

        {/* Newsletter Column */}
        <div className="lg:col-span-3 flex flex-col gap-gutter-md">
          <h3 className="font-label text-label-md text-on-surface uppercase">
            {dict.footer.newsletter}
          </h3>
          <p className="font-body text-body-sm text-on-surface-variant">
            {dict.footer.newsletterDesc}
          </p>
          <form className="flex gap-gutter-xs" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="athlete@kavro.tn"
              aria-label="Email for newsletter"
              className="w-full min-w-0 bg-surface-container-low border border-outline-variant focus:border-on-surface focus:outline-none text-on-surface placeholder:text-on-surface-variant px-gutter-md py-gutter-sm rounded-sm font-body text-body-sm"
            />
            <button
              type="submit"
              className="bg-primary hover:bg-primary-hover text-on-primary px-gutter-md py-gutter-sm rounded-sm font-headline text-label-md uppercase shrink-0 transition-colors"
            >
              {dict.actions.join}
            </button>
          </form>
          {subscribed && (
            <p className="font-mono text-label-sm text-on-surface bg-success px-gutter-sm py-gutter-xs rounded-sm">
              {dict.footer.newsletterSuccess}
            </p>
          )}
          <div className="flex items-center gap-gutter-md pt-gutter-xs">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase transition-colors"
            >
              INSTAGRAM
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase transition-colors"
            >
              TIKTOK
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-label-sm text-on-surface-variant hover:text-on-surface uppercase transition-colors"
            >
              FACEBOOK
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-mono text-label-sm text-on-surface-variant">
          {dict.footer.copyright}
        </p>
        <p className="font-mono text-label-sm text-on-surface-variant">
          support@kavro.tn · +216 [XX XXX XXX]
        </p>
      </div>
    </footer>
  );
}

