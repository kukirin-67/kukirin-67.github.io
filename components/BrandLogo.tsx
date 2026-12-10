"use client";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg" | "hero";
}

export function BrandLogo({
  variant = "light",
  showWordmark = true,
  size = "md",
}: BrandLogoProps) {
  const strokeColor = variant === "light" ? "#FFFFFF" : "#0A0A0D";
  const textColor = variant === "light" ? "text-white" : "text-[#0A0A0D]";

  const iconDim =
    size === "hero"
      ? "h-10 w-10 sm:h-12 sm:w-12"
      : size === "lg"
        ? "h-8 w-8"
        : size === "sm"
          ? "h-5 w-5"
          : "h-7 w-7";

  const wordSize =
    size === "hero"
      ? "text-3xl sm:text-5xl tracking-[0.36em] font-semibold"
      : size === "lg"
        ? "text-xl sm:text-2xl tracking-[0.34em] font-semibold"
        : size === "sm"
          ? "text-xs tracking-[0.28em] font-semibold"
          : "text-[17px] sm:text-[20px] tracking-[0.34em] font-semibold";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M 11 4.5 H 4.5 V 31.5 H 31.5 V 4.5 H 25"
          stroke={strokeColor}
          strokeWidth="1.75"
        />
        <path
          d="M 18 8.5 V 5.5 C 18 3.6 20.5 3.6 20.5 5.4"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 18 9.5 L 26.5 16.5 L 18 26.5 L 9.5 16.5 Z"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <circle cx="18" cy="16.5" r="2.3" fill="#E8AFC4" />
      </svg>

      {showWordmark && (
        <span className={`uppercase leading-none ${wordSize} ${textColor}`}>
          DRESSBOX
        </span>
      )}
    </span>
  );
}
