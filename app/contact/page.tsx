import type { Metadata } from "next";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ContactFormClient } from "@/components/contact/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach the KAVRO team in Tunisia for questions about KAVRO MAGLOCK, orders, or gym partnerships.",
};

export default function ContactPage() {
  return (
    <SiteChrome>
      <div className="max-w-7xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div>
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                GET IN TOUCH
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface uppercase mt-gutter-xs">
                CONTACT KAVRO
              </h1>
              <p className="font-body text-body-md text-on-surface-variant mt-gutter-sm text-pretty">
                Questions about KAVRO MAGLOCK, your order, or gym partnerships
                in Tunisia? Reach our team directly.
              </p>
            </div>

            <div className="bg-surface-container-low border border-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                  CUSTOMER SUPPORT EMAIL
                </span>
                <a
                  href="mailto:support@kavro.tn"
                  className="font-body text-title-md text-on-surface hover:text-on-surface-variant transition-colors"
                >
                  support@kavro.tn
                </a>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                  PHONE / WHATSAPP (TUNISIA)
                </span>
                <span className="font-mono text-mono-md text-on-surface">
                  +216 [XX XXX XXX]
                </span>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                  SOCIAL CHANNELS
                </span>
                <div className="flex items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-label-sm text-on-surface hover:text-primary uppercase transition-colors"
                  >
                    INSTAGRAM
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-label-sm text-on-surface hover:text-primary uppercase transition-colors"
                  >
                    TIKTOK
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-label-sm text-on-surface hover:text-primary uppercase transition-colors"
                  >
                    FACEBOOK
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <ContactFormClient />
        </div>
      </div>
    </SiteChrome>
  );
}

