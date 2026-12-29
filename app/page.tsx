import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Box,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { getFlagshipProduct } from "@/data/products";
import { formatTnd } from "@/lib/currency";

const GYM_PILLARS = [
  {
    icon: Zap,
    title: "PRACTICALITY",
    description: "Instant magnetic anchor on compatible steel equipment.",
  },
  {
    icon: Box,
    title: "ORGANIZATION",
    description: "Phone, earbuds, and keys secured in one integrated pocket.",
  },
  {
    icon: ShieldCheck,
    title: "HYGIENE",
    description: "Keeps your towel elevated off shared gym floors.",
  },
  {
    icon: Award,
    title: "PREMIUM BUILD",
    description: "High-density microfiber finished in KAVRO Burgundy.",
  },
];

const PLACEHOLDER_REVIEWS = [
  {
    quote:
      "“[Placeholder review: Athlete quote on magnetic attachment convenience during heavy squat and cable sessions.]”",
    author: "[ATHLETE NAME]",
    city: "TUNIS",
  },
  {
    quote:
      "“[Placeholder review: Feedback on keeping smartphone and AirPods organized inside the integrated pocket.]”",
    author: "[ATHLETE NAME]",
    city: "SOUSSE",
  },
  {
    quote:
      "“[Placeholder review: Commentary on microfiber texture, build quality, and Cash on Delivery experience.]”",
    author: "[ATHLETE NAME]",
    city: "SFAX",
  },
];

export default function HomePage() {
  const flagship = getFlagshipProduct();

  return (
    <SiteChrome>
      {/* Section 3: Full-Width Hero */}
      <section className="relative bg-surface border-b border-outline-variant overflow-hidden">
        <div className="relative min-h-[540px] lg:min-h-[680px] flex items-end lg:items-center">
          <Image
            src="/images/hero-athlete.png"
            alt="Athlete in matte black training shirt with burgundy KAVRO MAGLOCK towel over shoulder"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/75 to-surface/20 lg:bg-gradient-to-r lg:from-surface lg:via-surface/80 lg:to-transparent" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-gutter-md lg:px-gutter-xl py-section-sm lg:py-section-lg">
            <div className="max-w-xl flex flex-col gap-gutter-lg">
              <span
                role="status"
                className="self-start inline-flex items-center px-gutter-sm py-gutter-xs bg-surface-container border border-outline text-on-surface rounded-sm uppercase"
              >
                <span className="font-mono text-label-sm">
                  KAVRO MAGLOCK · FIRST DROP
                </span>
              </span>

              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface uppercase text-balance">
                BUILT FOR YOUR EVERY REP.
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Meet KAVRO MAGLOCK. The magnetic performance towel designed to
                make every gym session more convenient.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-sm">
                <Link
                  href={`/products/${flagship.slug}`}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
                >
                  <span className="font-headline text-label-lg">
                    DISCOVER MAGLOCK
                  </span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-gutter-sm bg-transparent border border-on-surface hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
                >
                  <span className="font-headline text-label-lg">
                    EXPLORE KAVRO
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Flagship Product Introduction */}
      <section className="py-section-sm lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 relative h-72 sm:h-80 lg:h-[460px] bg-surface border border-outline-variant rounded-sm overflow-hidden">
            <Image
              src="/images/maglock-studio-hero.png"
              alt="KAVRO MAGLOCK burgundy magnetic microfiber performance towel studio shot"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                FLAGSHIP RELEASE
              </span>
              <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-surface uppercase">
                {flagship.name}
              </h2>
              <p className="font-headline text-title-md text-on-surface-variant uppercase tracking-wider">
                {flagship.subtitle}
              </p>
            </div>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Engineered from premium microfiber with a strong magnetic
              attachment for compatible gym equipment and an integrated storage
              pocket for your phone, earbuds, and keys.
            </p>

            <div className="flex items-baseline justify-between border-y border-outline-variant py-gutter-md">
              <span className="font-label text-label-md text-on-surface-variant uppercase">
                LAUNCH PRICE
              </span>
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {formatTnd(flagship.priceTnd)}
              </span>
            </div>

            <Link
              href={`/products/${flagship.slug}`}
              className="w-full inline-flex items-center justify-center gap-gutter-sm bg-primary hover:bg-primary-hover text-on-primary px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="font-headline text-label-lg">
                SHOP KAVRO MAGLOCK
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: Product Innovation (2 Asymmetric Features) */}
      <section className="py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-section-sm lg:gap-section-lg">
          {/* Feature 01 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md order-2 lg:order-1">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                FEATURE 01 — MAGNETIC ATTACHMENT
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase text-balance">
                YOUR TOWEL. ALWAYS WITHIN REACH.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Anchor your towel directly onto compatible steel racks, cable
                towers, and bench frames between sets. No more dropping your
                towel on the gym floor or hunting for a hook.
              </p>
              <Link
                href={`/products/${flagship.slug}#magnetic`}
                className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-on-surface hover:text-on-surface-variant border-b border-primary pb-1 transition-colors"
              >
                <span>SEE HOW MAGLOCK WORKS</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
            <div className="lg:col-span-7 relative h-72 lg:h-[420px] order-1 lg:order-2 border border-outline-variant rounded-sm overflow-hidden bg-surface-container">
              <Image
                src="/images/maglock-magnetic-rack.png"
                alt="KAVRO MAGLOCK towel magnetically attached to a matte black gym squat rack"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Feature 02 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 relative h-72 lg:h-[420px] border border-outline-variant rounded-sm overflow-hidden bg-surface-container">
              <Image
                src="/images/maglock-pocket-detail.png"
                alt="Integrated pocket on KAVRO MAGLOCK holding a smartphone and wireless earbuds"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                FEATURE 02 — INTEGRATED POCKET
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase text-balance">
                YOUR ESSENTIALS. RIGHT WHERE YOU NEED THEM.
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                A dedicated integrated storage pocket keeps your smartphone,
                AirPods, locker keys, and gym card organized and off the floor
                while you train.
              </p>
              <Link
                href={`/products/${flagship.slug}#pocket`}
                className="self-start inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-on-surface hover:text-on-surface-variant border-b border-primary pb-1 transition-colors"
              >
                <span>EXPLORE POCKET STORAGE</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Built For The Gym (Navy Section) */}
      <section className="py-section-sm lg:py-section-lg bg-secondary text-on-secondary border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
            <div className="lg:col-span-7">
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                BUILT FOR THE GYM
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-secondary uppercase mt-gutter-xs text-balance">
                HYGIENE, ORGANIZATION, AND ZERO DISTRACTION.
              </h2>
            </div>
            <p className="lg:col-span-5 font-body text-body-md text-on-surface-variant text-pretty">
              Designed for lifters and daily athletes who expect their
              accessories to work as hard as they do.
            </p>
          </div>

          <div className="relative h-72 sm:h-80 lg:h-[480px] border border-outline rounded-sm overflow-hidden">
            <Image
              src="/images/gym-lifestyle-training.png"
              alt="Athlete training by cable machine with KAVRO MAGLOCK attached to frame"
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {GYM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="bg-surface/60 border border-outline rounded-sm p-gutter-lg flex flex-col gap-gutter-xs"
                >
                  <Icon
                    className="w-5 h-5 text-on-secondary mb-gutter-xs"
                    aria-hidden="true"
                  />
                  <h3 className="font-headline text-title-md text-on-secondary uppercase">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Brand Statement */}
      <section className="py-section-sm lg:py-section-lg bg-surface border-b border-outline-variant">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-xl text-center flex flex-col items-center gap-gutter-lg">
          <div className="w-12 h-1 bg-primary" />
          <h2 className="font-display text-display-xl-mobile lg:text-display-xl text-on-surface uppercase text-balance">
            POWER. PRECISION. INNOVATION.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Born in Tunisia with an uncompromising standard for athletic gear.
            Every KAVRO piece removes friction from your training environment so
            your focus stays on the bar.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center justify-center bg-transparent border border-on-surface hover:bg-inverse-surface hover:text-inverse-on-surface text-on-surface px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
          >
            <span className="font-headline text-label-lg">READ OUR STORY</span>
          </Link>
        </div>
      </section>

      {/* Section 8: Social Proof (Clearly Marked Placeholders) */}
      <section className="py-section-sm lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div>
              <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                COMMUNITY FEEDBACK [PLACEHOLDER]
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface uppercase mt-gutter-xs">
                ATHLETE IMPRESSIONS
              </h2>
            </div>
            <span className="font-mono text-label-sm text-on-surface-variant uppercase">
              VERIFIED REVIEWS COMING SOON
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {PLACEHOLDER_REVIEWS.map((review) => (
              <article
                key={review.city}
                className="h-full bg-surface-container border border-outline-variant rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg"
              >
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {review.quote}
                </p>
                <div className="border-t border-outline-variant pt-gutter-md flex items-center justify-between">
                  <span className="font-label text-label-md text-on-surface uppercase">
                    {review.author}
                  </span>
                  <span className="font-mono text-label-sm text-on-surface-variant">
                    {review.city}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="py-section-sm lg:py-section-lg bg-primary text-on-primary">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-label-sm uppercase tracking-wider text-on-primary">
              FIRST PRODUCTION BATCH · TUNISIA
            </span>
            <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-on-primary uppercase text-balance">
              ELEVATE YOUR GYM EXPERIENCE.
            </h2>
          </div>
          <Link
            href={`/products/${flagship.slug}`}
            className="shrink-0 inline-flex items-center justify-center bg-inverse-surface text-inverse-on-surface hover:bg-surface hover:text-on-surface px-gutter-xl py-gutter-md rounded-sm uppercase transition-colors"
          >
            <span className="font-headline text-label-lg">
              SHOP KAVRO MAGLOCK
            </span>
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
