"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { KavroLogo } from "./KavroLogo";
import { useCart } from "@/providers/CartProvider";
import { useI18n } from "@/providers/I18nProvider";
import type { Locale } from "@/data/i18n";

const LOCALES: Locale[] = ["en", "fr", "ar"];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount, openDrawer } = useCart();
  const { locale, dict, setLocale } = useI18n();

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = [
    { href: "/", label: dict.nav.home, isActive: pathname === "/" },
    {
      href: "/shop",
      label: dict.nav.shop,
      isActive: pathname === "/shop" || pathname.startsWith("/products/"),
    },
    {
      href: "/about",
      label: dict.nav.ourStory,
      isActive: pathname === "/about",
    },
    { href: "/faq", label: dict.nav.faq, isActive: pathname === "/faq" },
    {
      href: "/contact",
      label: dict.nav.contact,
      isActive: pathname === "/contact",
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-drawer"
          aria-label={
            mobileMenuOpen ? dict.actions.closeMenu : dict.actions.openMenu
          }
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-surface-container hover:bg-surface-container-high border border-outline-variant rounded-sm text-on-surface transition-colors"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>

        {/* Brand Logo */}
        <KavroLogo />

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-gutter-xl"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-label text-label-md uppercase pb-1 transition-colors ${
                link.isActive
                  ? "text-on-surface border-b-2 border-primary"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-gutter-sm">
          {/* Language Selector */}
          <div
            className="hidden sm:flex items-center border border-outline-variant rounded-sm overflow-hidden mr-gutter-xs"
            role="group"
            aria-label="Language selector"
          >
            {LOCALES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                aria-pressed={locale === code}
                className={`px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase transition-colors ${
                  locale === code
                    ? "bg-surface-container-high text-on-surface"
                    : "bg-surface text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`${dict.actions.shoppingBag}, ${itemCount} item${
              itemCount === 1 ? "" : "s"
            }`}
            className={`relative inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 bg-surface-container hover:bg-surface-container-high text-on-surface border rounded-sm transition-colors ${
              pathname === "/cart" ? "border-primary" : "border-outline-variant"
            }`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            {itemCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-1.5 -end-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-gutter-xs bg-primary text-on-primary rounded-sm tabular-nums"
              >
                <span className="font-mono text-label-sm">{itemCount}</span>
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden bg-surface-container-low border-t border-outline-variant px-gutter-md py-gutter-lg"
        >
          <nav
            className="flex flex-col gap-gutter-md"
            aria-label="Mobile Navigation"
          >
            <Link
              href="/"
              onClick={closeMobileMenu}
              className={`font-headline text-title-md uppercase py-gutter-xs ps-gutter-md ${
                pathname === "/"
                  ? "text-on-surface border-s-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {dict.nav.home}
            </Link>
            <Link
              href="/shop"
              onClick={closeMobileMenu}
              className={`font-headline text-title-md uppercase py-gutter-xs ps-gutter-md ${
                pathname === "/shop"
                  ? "text-on-surface border-s-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {dict.nav.shop}
            </Link>
            <Link
              href="/products/kavro-maglock"
              onClick={closeMobileMenu}
              className={`font-headline text-title-md uppercase py-gutter-xs ps-gutter-md ${
                pathname.startsWith("/products/")
                  ? "text-on-surface border-s-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {dict.nav.maglock}
            </Link>
            <Link
              href="/about"
              onClick={closeMobileMenu}
              className={`font-headline text-title-md uppercase py-gutter-xs ps-gutter-md ${
                pathname === "/about"
                  ? "text-on-surface border-s-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {dict.nav.ourStory}
            </Link>
            <Link
              href="/faq"
              onClick={closeMobileMenu}
              className={`font-headline text-title-md uppercase py-gutter-xs ps-gutter-md ${
                pathname === "/faq"
                  ? "text-on-surface border-s-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {dict.nav.faq}
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className={`font-headline text-title-md uppercase py-gutter-xs ps-gutter-md ${
                pathname === "/contact"
                  ? "text-on-surface border-s-2 border-primary"
                  : "text-on-surface-variant"
              }`}
            >
              {dict.nav.contact}
            </Link>

            {/* Mobile Language Selector */}
            <div className="pt-gutter-md mt-gutter-xs border-t border-outline-variant flex items-center gap-gutter-sm ps-gutter-md">
              {LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLocale(code)}
                  aria-pressed={locale === code}
                  className={`px-gutter-md py-gutter-xs font-mono text-label-sm uppercase border rounded-sm transition-colors ${
                    locale === code
                      ? "bg-surface-container-high border-on-surface text-on-surface"
                      : "bg-surface border-outline-variant text-on-surface-variant"
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
