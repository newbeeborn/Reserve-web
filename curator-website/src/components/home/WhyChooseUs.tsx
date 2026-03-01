const BADGES = [
  {
    label: "Free Shipping",
    description: "On orders over $500",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M5 18h14M5 18a2 2 0 01-2-2V8a2 2 0 012-2h9l5 5v5a2 2 0 01-2 2M5 18a2 2 0 002 2h10a2 2 0 002-2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </svg>
    ),
  },
  {
    label: "Easy Returns",
    description: "30-day hassle-free returns",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 10h10a5 5 0 010 10H9M3 10l4-4M3 10l4 4" />
      </svg>
    ),
  },
  {
    label: "Secure Payment",
    description: "SSL encrypted checkout",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
  },
  {
    label: "Premium Quality",
    description: "Handpicked designer pieces",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-12 tablet:py-16 border-t border-black/10 bg-neutral-50">
      <div className="max-w-container mx-auto px-5 tablet:px-8 desktop:px-12">
        <div className="grid grid-cols-2 desktop:grid-cols-4 gap-6 tablet:gap-8">
          {BADGES.map((badge) => (
            <div key={badge.label} className="flex flex-col items-center text-center">
              <div className="flex items-center justify-center w-14 h-14 rounded-full border border-black/10 mb-3 text-accent">
                {badge.icon}
              </div>
              <h3 className="text-sm font-semibold">{badge.label}</h3>
              <p className="text-xs text-black/50 mt-1">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
