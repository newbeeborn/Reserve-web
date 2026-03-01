import { getProducts } from "@/lib/shopify/client";
import { PromoBanner } from "@/components/home/PromoBanner";
import { MarqueeTicker } from "@/components/home/MarqueeTicker";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { TrendingNow } from "@/components/home/TrendingNow";
import { NewArrivals } from "@/components/home/NewArrivals";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default async function HomePage() {
  const [heroProducts, trendingProducts, newProducts] = await Promise.all([
    getProducts({ limit: 4 }),
    getProducts({ limit: 8 }),
    getProducts({ collection: "new-arrivals", limit: 4 }),
  ]);

  return (
    <>
      <PromoBanner products={heroProducts} />
      <MarqueeTicker />
      <ShopByCategory />
      <TrendingNow products={trendingProducts} />
      <NewArrivals products={newProducts} />
      <CustomerReviews />
      <WhyChooseUs />
    </>
  );
}
