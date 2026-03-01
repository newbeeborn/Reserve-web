import Image from "next/image";

export function EditorialBanner() {
  return (
    <section className="relative w-full overflow-hidden" style={{ aspectRatio: "16/7" }}>
      <Image
        src="https://framerusercontent.com/images/sGEEPhmCCJBmplN1u4WIxLRO0.jpg"
        alt="Editorial"
        fill
        className="object-cover"
        unoptimized
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/35" />

      {/* Quote */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-8">
        <blockquote className="font-bricolage text-2xl tablet:text-4xl desktop:text-5xl font-normal leading-snug text-white text-center max-w-3xl">
          &ldquo;Less, but better.&rdquo;
        </blockquote>
      </div>
    </section>
  );
}
