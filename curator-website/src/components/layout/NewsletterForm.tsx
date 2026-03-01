"use client";

export function NewsletterForm() {
  return (
    <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
      <input
        type="email"
        placeholder="your@email.com"
        className="bg-transparent border border-black/20 px-3 h-10 text-sm placeholder:text-black/40 focus:border-black outline-none transition-colors"
      />
      <button
        type="submit"
        className="h-10 bg-black text-cream text-xs font-semibold uppercase tracking-widest hover:bg-black/80 transition-colors"
      >
        Subscribe
      </button>
    </form>
  );
}
