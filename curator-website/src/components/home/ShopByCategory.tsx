import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  {
    title: "Chairs",
    href: "/collections/chairs",
    image: "https://picsum.photos/seed/cat-chairs/600/600",
    count: 7,
  },
  {
    title: "Tables",
    href: "/collections/tables",
    image: "https://picsum.photos/seed/cat-tables/600/600",
    count: 5,
  },
  {
    title: "Lamps",
    href: "/collections/lamps",
    image: "https://picsum.photos/seed/cat-lamps/600/600",
    count: 6,
  },
  {
    title: "Decor",
    href: "/collections/shelving",
    image: "https://picsum.photos/seed/cat-decor/600/600",
    count: 1,
  },
];

export function ShopByCategory() {
  return (
    <section className="py-12 tablet:py-16">
      <div className="max-w-container mx-auto px-5 tablet:px-8 desktop:px-12">
        {/* Section header */}
        <div className="text-center mb-8 tablet:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
            Browse Our Collections
          </p>
          <h2 className="font-bricolage font-extrabold text-3xl tablet:text-4xl">
            Shop by Category
          </h2>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-2 desktop:grid-cols-4 gap-4 tablet:gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className="group relative block overflow-hidden bg-neutral-100 aspect-square"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 810px) 50vw, 25vw"
                unoptimized
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300" />
              {/* Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h3 className="font-bricolage font-extrabold text-xl tablet:text-2xl">
                  {cat.title}
                </h3>
                <span className="mt-1 text-xs text-white/70">
                  {cat.count} {cat.count === 1 ? "item" : "items"}
                </span>
                <span className="mt-3 text-xs font-semibold uppercase tracking-wider border border-white/50 px-4 py-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Explore
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
