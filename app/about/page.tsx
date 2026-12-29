import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteChrome } from "@/components/layout/SiteChrome";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "KAVRO — Power. Precision. Innovation. Launching in Tunisia with an uncompromising standard for functional fitness gear.",
};

const PILLARS = [
  {
    number: "01",
    title: "POWER",
    description:
      "Built for athletes who bring intent to every session. Functional accessories that match the intensity of strength training.",
  },
  {
    number: "02",
    title: "PRECISION",
    description:
      "Every detail serves a purpose in the gym — from magnetic attachment placement to pocket organization.",
  },
  {
    number: "03",
    title: "INNOVATION",
    description:
      "Practical design solutions that eliminate small daily friction inside modern training spaces.",
  },
];

export default function AboutPage() {
  return (
    <SiteChrome>
      {/* Editorial Hero */}
      <section className="relative bg-surface border-b border-outline-variant">
        <div className="relative min-h-[420px] lg:min-h-[480px] flex items-end">
          <Image
            src="/images/our-story-hero.png"
            alt="Dark minimalist strength training gym with KAVRO towel"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/30" />
          <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-lg">
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">
              OUR STORY · KAVRO
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-lg text-on-surface uppercase mt-gutter-sm max-w-3xl text-balance">
              MORE THAN EQUIPMENT. A BETTER WAY TO TRAIN.
            </h1>
          </div>
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="py-section-sm lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="bg-surface border border-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-sm"
            >
              <span className="self-start font-mono text-label-sm bg-primary text-on-primary px-gutter-sm py-gutter-xs rounded-sm uppercase">
                {pillar.number}
              </span>
              <h2 className="font-headline text-headline-md text-on-surface uppercase mt-gutter-xs">
                {pillar.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Brand Origin Placeholder */}
      <section className="py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-lg">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            BRAND NARRATIVE [EDITABLE PLACEHOLDER]
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase">
            LAUNCHING IN TUNISIA. DESIGNED FOR GLOBAL STANDARDS.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            [Placeholder: Insert KAVRO&apos;s official founder note and brand
            origin story here. KAVRO begins with a focused first batch of KAVRO
            MAGLOCK in Tunisia, crafted for lifters and fitness enthusiasts who
            value quality, hygiene, and purposeful design.]
          </p>
          <div className="pt-gutter-sm">
            <Link
              href="/products/kavro-maglock"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
            >
              <span className="font-headline text-label-lg">
                DISCOVER KAVRO MAGLOCK
              </span>
            </Link>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

