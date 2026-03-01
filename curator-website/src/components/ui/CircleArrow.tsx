"use client";

import { cn } from "@/lib/utils";

interface CircleArrowProps {
  className?: string;
}

export function CircleArrow({ className }: CircleArrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center w-6 h-6 rounded-full border border-current",
        "transition-all duration-150 ease-in-out",
        "group-hover:bg-black group-hover:border-black group-hover:text-cream",
        className
      )}
    >
      <svg
        width="10"
        height="10"
        viewBox="0 0 10 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 8L8 2M8 2H3.5M8 2V6.5" />
      </svg>
    </span>
  );
}
