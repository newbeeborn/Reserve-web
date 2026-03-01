import Link from "next/link";
import { NewsletterBar } from "@/components/home/NewsletterBar";

export function Footer() {
  return (
    <footer>
      <NewsletterBar />

      <div className="grid grid-cols-1 tablet:grid-cols-3 divide-y tablet:divide-y-0 tablet:divide-x divide-black/10 border-t border-black/10">
        {/* Col 1 */}
        <div className="px-5 tablet:px-8 py-6 flex flex-col gap-1">
          <span className="text-xs text-black/50">© 2026 FF Shop</span>
          <span className="text-xs text-black/50">Curated Design for Timeless Living</span>
        </div>

        {/* Col 2 */}
        <div className="px-5 tablet:px-8 py-6 flex flex-col gap-2">
          {[
            { href: "#", label: "Terms & Conditions" },
            { href: "#", label: "Shipping & Returns" },
            { href: "#", label: "Privacy Policy" },
          ].map(({ href, label }) => (
            <Link key={label} href={href} className="text-xs text-black/50 hover:text-black transition-colors">
              {label}
            </Link>
          ))}
        </div>

        {/* Col 3 */}
        <div className="px-5 tablet:px-8 py-6 flex flex-col gap-2">
          {[
            { href: "#", label: "Instagram" },
            { href: "#", label: "Press" },
            { href: "#", label: "FAQ" },
          ].map(({ href, label }) => (
            <Link key={label} href={href} className="text-xs text-black/50 hover:text-black transition-colors">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
