import { getProducts } from "@/lib/shopify/client";
import { Hero } from "@/components/home/Hero";
import { MarqueeTicker } from "@/components/home/MarqueeTicker";
import { StatementText } from "@/components/home/StatementText";
import { HomeProductGrid } from "@/components/home/HomeProductGrid";
import { EditorialBanner } from "@/components/home/EditorialBanner";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";

export default async function HomePage() {
  const featuredProducts = await getProducts({ limit: 3 });

  return (
    <>
      <Hero />
      <MarqueeTicker />
      <StatementText />
      <HomeProductGrid products={featuredProducts} />
      <EditorialBanner />
      <TestimonialCarousel />
    </>
  );
}
