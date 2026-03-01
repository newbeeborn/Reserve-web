import { getProducts } from "@/lib/shopify/client";
import { Hero } from "@/components/home/Hero";
import { HomeProductGrid } from "@/components/home/HomeProductGrid";
import { EditorialBanner } from "@/components/home/EditorialBanner";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";

export default async function HomePage() {
  const featuredProducts = await getProducts({ limit: 3 });

  return (
    <>
      <Hero />
      {/* Generous whitespace replaces the marquee ticker */}
      <div className="h-16 tablet:h-24" />
      <HomeProductGrid products={featuredProducts} />
      <EditorialBanner />
      <TestimonialCarousel />
    </>
  );
}
