"use client";

import { useState } from "react";

export function NewsletterBar() {
  const [email, setEmail] = useState("");

  return (
    <div className="border-t border-black/10 flex flex-col tablet:flex-row items-start tablet:items-center justify-between gap-4 px-5 tablet:px-8 py-5">
      <p className="text-sm">
        Subscribe for our Newsletter and get a 10% Discount.
      </p>
      <form
        className="flex items-center gap-2 w-full tablet:w-auto"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="email"
          placeholder="Your E-Mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 tablet:w-56 bg-black/8 rounded-full px-4 py-2 text-sm placeholder:text-black/40 outline-none border border-transparent focus:border-black/20 transition-colors"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 bg-black text-cream text-sm rounded-full px-5 py-2 hover:bg-black/80 transition-colors whitespace-nowrap"
        >
          Subscribe <span>→</span>
        </button>
      </form>
    </div>
  );
}
