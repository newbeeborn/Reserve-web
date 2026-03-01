import Image from "next/image";

export function EditorialBanner() {
  return (
    <div className="relative w-full overflow-hidden" style={{ aspectRatio: "21/9" }}>
      <Image
        src="https://framerusercontent.com/images/sGEEPhmCCJBmplN1u4WIxLRO0.jpg"
        alt="Editorial"
        fill
        className="object-cover"
        unoptimized
      />
    </div>
  );
}
