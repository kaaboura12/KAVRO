import type { Metadata } from "next";
import {
  Wix_Madefor_Display,
  Radio_Canada_Big,
  Spline_Sans_Mono,
} from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/providers/CartProvider";
import { I18nProvider } from "@/providers/I18nProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";

const wixMadeforDisplay = Wix_Madefor_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-wix-madefor-display",
  display: "swap",
});

const radioCanadaBig = Radio_Canada_Big({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-radio-canada-big",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-spline-sans-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KAVRO — Built For Your Every Rep | Magnetic Performance Towel",
    template: "%s — KAVRO",
  },
  description:
    "KAVRO builds premium fitness accessories in Tunisia. Discover KAVRO MAGLOCK — the magnetic performance towel with integrated essentials pocket.",
  openGraph: {
    title: "KAVRO — Built For Your Every Rep",
    description:
      "Meet KAVRO MAGLOCK. The magnetic performance towel designed to make every gym session more convenient.",
    locale: "en_TN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${wixMadeforDisplay.variable} ${radioCanadaBig.variable} ${splineSansMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-body selection:bg-primary selection:text-on-primary">
        <I18nProvider>
          <CartProvider>
            {children}
            <CartDrawer />
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
