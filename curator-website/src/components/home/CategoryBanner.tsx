import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface CategoryItem {
  handle: string;
  title: string;
  subtitle: string;
  imageSeed: number;
  href: string;
}

const categories: CategoryItem[] = [
  {
    handle: "outerwear",
    title: "Outerwear",
    subtitle: "Built for the long haul",
    imageSeed: 200,
    href: "/collections/outerwear",
  },
  {
    handle: "accessories",
    title: "Accessories",
    subtitle: "The considered finishing touch",
    imageSeed: 201,
    href: "/collections/accessories",
  },
];

export function CategoryBanner() {
  return (
    <section className="py-16 tablet:py-20 border-t border-black/10">
      <div className="max-w-container mx-auto px-4 tablet:px-6 desktop:px-8">
        {/* Section header */}
        <div className="mb-8 tablet:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
            Shop by Category
          </p>
          <h2 className="font-bricolage font-extrabold text-3xl tablet:text-4xl">
            Explore the Range
          </h2>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-5">
          {categories.map((cat) => (
            <Link key={cat.handle} href={cat.href} className="group relative block overflow-hidden bg-black/5">
              {/* Image */}
              <div className="relative h-[380px] tablet:h-[480px]">
                <Image
                  src={`https://picsum.photos/seed/${cat.imageSeed}/900/600`}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 810px) 100vw, 50vw"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              </div>

              {/* Text */}
              <div className="absolute bottom-0 left-0 right-0 p-6 tablet:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-1">
                  {cat.subtitle}
                </p>
                <h3 className="font-bricolage font-extrabold text-2xl tablet:text-3xl text-white mb-4">
                  {cat.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white border border-white/50 px-4 py-2 group-hover:bg-white group-hover:text-black transition-colors">
                  Shop {cat.title}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Full-width banner for all collections */}
        <div className="mt-5 relative overflow-hidden bg-black h-[200px] tablet:h-[240px] group">
          <Image
            src="https://picsum.photos/seed/300/1400/400"
            alt="All Collections"
            fill
            className="object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
            sizes="100vw"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60 mb-2">
              The full edit
            </p>
            <h3 className="font-bricolage font-extrabold text-3xl tablet:text-4xl mb-6">
              Shop All
            </h3>
            <Link href="/shop">
              <Button variant="outline" size="md" className="border-white text-white hover:bg-white hover:text-black">
                Browse Everything
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
