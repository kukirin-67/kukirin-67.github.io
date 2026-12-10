"use client";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  showSubline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  variant = "light",
  showWordmark = true,
  showSubline = false,
  size = "md",
}: BrandLogoProps) {
  const strokeColor = variant === "light" ? "#FFFFFF" : "#0A0A0D";
  const textColor = variant === "light" ? "text-white" : "text-[#0A0A0D]";
  const subColor =
    variant === "light" ? "text-[#a4a4b0]" : "text-[#6e6e79]";

  const iconDim =
    size === "lg" ? "h-9 w-9" : size === "sm" ? "h-6 w-6" : "h-7 w-7";
  const wordSize =
    size === "lg"
      ? "text-xl tracking-[0.32em]"
      : size === "sm"
        ? "text-sm tracking-[0.26em]"
        : "text-[16px] sm:text-[18px] tracking-[0.3em]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Bespoke DRESSBOX Couture Capsule Monogram */}
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        {/* Architectural capsule box frame with open top couture notch */}
        <path
          d="M 11 4.5 H 4.5 V 31.5 H 31.5 V 4.5 H 25"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        {/* Minimalist hanger hook rising from box opening */}
        <path
          d="M 18 8.5 V 5.5 C 18 3.6 20.5 3.6 20.5 5.4"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Geometric DB couture diamond / garment silhouette inside box */}
        <path
          d="M 18 9.5 L 26.5 16.5 L 18 26.5 L 9.5 16.5 Z"
          stroke={strokeColor}
          strokeWidth="1.35"
          strokeLinejoin="miter"
        />
        {/* Signature blush-rose atelier pin point */}
        <circle cx="18" cy="16.5" r="2.1" fill="#E8AFC4" />
      </svg>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`font-semibold uppercase ${wordSize} ${textColor}`}>
            DRESSBOX
          </span>
          {showSubline && (
            <span
              className={`mt-1 text-[9px] font-medium uppercase tracking-[0.26em] ${subColor}`}
            >
              ATELIER KAPSUŁOWE
            </span>
          )}
        </span>
      )}
    </span>
  );
}
