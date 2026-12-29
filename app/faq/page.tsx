import type { Metadata } from "next";
import Link from "next/link";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { AccordionItem } from "@/components/ui/Accordion";
import { FAQ_SECTIONS } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ & Customer Support",
  description:
    "Answers about KAVRO MAGLOCK, orders, delivery across Tunisia, Cash on Delivery, and returns.",
};

export default function FaqPage() {
  return (
    <SiteChrome>
      <div className="max-w-4xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-lg flex flex-col gap-gutter-xl">
        <div className="border-b border-outline-variant pb-gutter-lg">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            CUSTOMER SUPPORT
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface uppercase mt-gutter-xs">
            FREQUENTLY ASKED QUESTIONS
          </h1>
        </div>

        {/* Category Jump Links */}
        <div className="flex flex-wrap gap-gutter-sm">
          {FAQ_SECTIONS.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="px-gutter-md py-gutter-xs bg-surface-container border border-outline-variant hover:border-on-surface rounded-sm font-mono text-label-sm uppercase transition-colors"
            >
              {section.label}
            </a>
          ))}
          <a
            href="#returns"
            className="px-gutter-md py-gutter-xs bg-surface-container border border-outline-variant hover:border-on-surface rounded-sm font-mono text-label-sm uppercase transition-colors"
          >
            RETURNS
          </a>
        </div>

        {/* FAQ Sections */}
        {FAQ_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="flex flex-col gap-gutter-md scroll-mt-24"
          >
            <h2 className="font-headline text-title-lg text-on-surface uppercase">
              {section.number}. {section.title}
            </h2>
            <div
              id={section.id === "payment" ? "returns" : undefined}
              className="border-t border-outline-variant"
            >
              {section.items.map((item) => (
                <AccordionItem
                  key={item.question}
                  title={item.question}
                  defaultOpen={item.defaultOpen}
                >
                  <p>{item.answer}</p>
                </AccordionItem>
              ))}
            </div>
          </section>
        ))}

        {/* Support Callout */}
        <div className="bg-surface-container border border-outline-variant rounded-sm p-gutter-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg">
          <div>
            <h3 className="font-headline text-title-lg text-on-surface uppercase">
              STILL HAVE QUESTIONS?
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Our Tunisia support team is ready to help.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase shrink-0 transition-colors"
          >
            <span className="font-headline text-label-lg">CONTACT SUPPORT</span>
          </Link>
        </div>
      </div>
    </SiteChrome>
  );
}

