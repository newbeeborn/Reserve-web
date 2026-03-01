import Link from "next/link";

const CATEGORIES = [
  { handle: "all", href: "/shop", label: "Show All" },
  { handle: "chairs", href: "/collections/chairs", label: "Chairs" },
  { handle: "tables", href: "/collections/tables", label: "Tables" },
  { handle: "lamps", href: "/collections/lamps", label: "Lamps" },
];

interface CategoryHeaderProps {
  active: string; // "all" | "chairs" | "tables" | "lamps"
  count: number;
}

export function CategoryHeader({ active, count }: CategoryHeaderProps) {
  const activeCategory = CATEGORIES.find((c) => c.handle === active) ?? CATEGORIES[0];
  const others = CATEGORIES.filter((c) => c.handle !== active);

  return (
    <section className="flex flex-col items-center justify-center py-16 tablet:py-24 text-center">
      {/* Active */}
      <div className="flex items-baseline gap-2">
        <h1 className="font-bricolage font-semibold text-[32px] tablet:text-[48px] desktop:text-[60px] leading-none tracking-[-0.02em]">
          {activeCategory.label}
        </h1>
        <span className="font-bricolage text-lg tablet:text-2xl text-black/40 tracking-[-0.01em]">
          ({count})
        </span>
      </div>

      {/* Others */}
      <div className="flex flex-col items-center mt-1">
        {others.map((cat) => (
          <Link
            key={cat.handle}
            href={cat.href}
            className="font-bricolage font-semibold text-[32px] tablet:text-[48px] desktop:text-[60px] leading-none tracking-[-0.02em] text-black/15 hover:text-black/40 transition-colors"
          >
            {cat.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
