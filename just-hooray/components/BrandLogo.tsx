import React from "react";

interface BrandLogoProps {
  variant?: "full" | "mark";
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export function BrandLogo({
  variant = "full",
  tone = "dark",
  size = "md",
  showSubtitle = false,
}: BrandLogoProps) {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
  };

  const textSizes = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  };

  const badgeBg = tone === "dark" ? "#2C221E" : "#F7F4EF";
  const roofStroke = tone === "dark" ? "#F7F4EF" : "#2C221E";
  const accentColor = "#C68B59";
  const wordmarkColor = tone === "dark" ? "text-[#2C221E]" : "text-[#F7F4EF]";
  const subtitleColor =
    tone === "dark" ? "text-[#7A6252]" : "text-[#E6D9C9]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect x="4" y="4" width="56" height="56" rx="16" fill={badgeBg} />
        <path
          d="M17 31L32 18L47 31"
          stroke={roofStroke}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="33" r="2.4" fill={accentColor} />
        <circle cx="38" cy="33" r="2.4" fill={accentColor} />
        <path
          d="M22 40.5C24.8 44.8 39.2 44.8 42 40.5"
          stroke={accentColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>

      {variant === "full" && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-extrabold tracking-tight ${textSizes[size]} ${wordmarkColor}`}
          >
            just <span className="text-[#B5743E]">hooray</span>
          </span>
          {showSubtitle && (
            <span
              className={`mt-1 text-[10px] font-semibold tracking-[0.16em] uppercase ${subtitleColor}`}
            >
              Interior Carpentry
            </span>
          )}
        </span>
      )}
    </span>
  );
}
