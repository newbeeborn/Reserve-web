import { getProducts } from "@/lib/shopify/client";
import { ImmersiveHero } from "@/components/home/ImmersiveHero";
import { MarqueeTicker } from "@/components/home/MarqueeTicker";
import { BrandStoryTimeline } from "@/components/home/BrandStoryTimeline";
import { EditorPicks } from "@/components/home/EditorPicks";
import { BehindTheCraft } from "@/components/home/BehindTheCraft";
import { PressReviews } from "@/components/home/PressReviews";

export default async function HomePage() {
  const featuredProducts = await getProducts({ limit: 3 });

  return (
    <>
      <ImmersiveHero />
      <MarqueeTicker />
      <BrandStoryTimeline />
      <EditorPicks products={featuredProducts} />
      <BehindTheCraft />
      <PressReviews />
    </>
  );
}
