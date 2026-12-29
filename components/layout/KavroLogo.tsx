import Link from "next/link";

interface KavroLogoProps {
  className?: string;
}

export function KavroLogo({ className = "" }: KavroLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-gutter-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-surface ${className}`}
      aria-label="KAVRO Home"
    >
      <svg
        className="w-8 h-6 shrink-0"
        viewBox="0 0 64 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M26 4L6 28H17L37 4H26Z" fill="#641D35" />
        <path d="M44 4L20 32H31L55 4H44Z" fill="#641D35" />
        <path d="M22 36L14 44H27L34 36H22Z" fill="#641D35" />
        <path d="M35 28L46 44H58L44 24L35 28Z" fill="#641D35" />
      </svg>
      <span className="font-headline text-title-lg tracking-widest text-on-surface uppercase">
        KAVRO
      </span>
    </Link>
  );
}

