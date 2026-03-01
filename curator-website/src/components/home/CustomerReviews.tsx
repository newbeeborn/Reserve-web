import Image from "next/image";

const REVIEWS = [
  {
    name: "Anna Herzog",
    avatar: "https://picsum.photos/seed/rev1/80/80",
    rating: 5,
    snippet:
      "Every piece feels considered and purposeful. The Clerici chair exceeded my expectations in both quality and comfort.",
    product: "Clerici Lounge Chair",
  },
  {
    name: "Marcus Reiter",
    avatar: "https://picsum.photos/seed/rev2/80/80",
    rating: 5,
    snippet:
      "The M001 Side Table is a statement piece. Solid marble, flawless finish. Worth every cent.",
    product: "M001 Side Table",
  },
  {
    name: "Sophie Lund",
    avatar: "https://picsum.photos/seed/rev3/80/80",
    rating: 4,
    snippet:
      "Beautiful Bellhop lamp — the cordless feature is game-changing. Only wish it came in more colours.",
    product: "Bellhop Floor Lamp",
  },
  {
    name: "James Whitfield",
    avatar: "https://picsum.photos/seed/rev4/80/80",
    rating: 5,
    snippet:
      "Exceptional craftsmanship on the Ele Armchair. It's the centrepiece of our living room now.",
    product: "Ele Armchair",
  },
  {
    name: "Lena Krause",
    avatar: "https://picsum.photos/seed/rev5/80/80",
    rating: 5,
    snippet:
      "Fast shipping, beautifully packaged. The Bit Coffee Table is exactly as pictured — minimalist perfection.",
    product: "Bit Coffee Table",
  },
  {
    name: "David Chen",
    avatar: "https://picsum.photos/seed/rev6/80/80",
    rating: 4,
    snippet:
      "The Section Shelving system is incredibly well-designed. Easy assembly, rock-solid build.",
    product: "Section Shelving",
  },
];

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.5"
      className={filled ? "text-yellow-500" : "text-black/20"}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

export function CustomerReviews() {
  return (
    <section className="py-12 tablet:py-16 border-t border-black/10">
      <div className="max-w-container mx-auto px-5 tablet:px-8 desktop:px-12">
        {/* Header */}
        <div className="text-center mb-8 tablet:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/50 mb-2">
            Trusted by Thousands
          </p>
          <h2 className="font-bricolage font-extrabold text-3xl tablet:text-4xl">
            Customer Reviews
          </h2>
        </div>

        {/* Review grid */}
        <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="border border-black/10 p-5 tablet:p-6 hover:border-black/20 transition-colors"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} filled={i < review.rating} />
                ))}
              </div>

              {/* Snippet */}
              <p className="text-sm leading-relaxed text-black/70 mb-4">
                &ldquo;{review.snippet}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-neutral-100">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">{review.name}</p>
                  <p className="text-xs text-black/40">
                    Purchased: {review.product}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
