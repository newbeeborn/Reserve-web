import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/layout/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { SearchModal } from "@/components/search/SearchModal";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { IntroOverlay } from "@/components/layout/IntroOverlay";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FF Shop — Thoughtfully Crafted Fashion",
    template: "%s | FF Shop",
  },
  description:
    "Thoughtfully sourced materials, considered construction. Pieces made to be worn for years, not weeks.",
  openGraph: {
    type: "website",
    siteName: "FF Shop",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <body>
        <Providers>
          <IntroOverlay />
          <Header />
          <MobileDrawer />
          <main className="pt-12">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
        </Providers>
      </body>
    </html>
  );
}
