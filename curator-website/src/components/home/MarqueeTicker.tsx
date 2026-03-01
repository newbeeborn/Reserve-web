const MESSAGE = "Free Shipping for all orders over $500";
const REPEAT = 8;

export function MarqueeTicker() {
  return (
    <div className="border-y border-black/10 overflow-hidden py-3">
      <div className="flex w-max animate-marquee">
        {Array.from({ length: REPEAT }).map((_, i) => (
          <span key={i} className="text-xs whitespace-nowrap px-8">
            {MESSAGE}
          </span>
        ))}
      </div>
    </div>
  );
}
