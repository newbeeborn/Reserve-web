import { cn } from "@/lib/utils";

type BadgeVariant = "new" | "sale" | "soldout";

interface BadgeProps {
  variant: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  new: "bg-black text-cream",
  sale: "bg-red-600 text-white",
  soldout: "bg-black/40 text-white",
};

const variantLabels: Record<BadgeVariant, string> = {
  new: "New",
  sale: "Sale",
  soldout: "Sold Out",
};

export function Badge({ variant, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
        variantClasses[variant],
        className
      )}
    >
      {variantLabels[variant]}
    </span>
  );
}
